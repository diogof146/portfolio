"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { NOISE, autoSize, covered, fullscreenShader } from "@/gl/gl"
import { CONTOURS } from "@/motion/themes"
import s from "./ContourLines.module.css"

const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 uRes;
uniform float uUnit;
uniform float uTime;
uniform vec3 uMouse;
uniform vec3 uColor;
uniform float uAlpha;
${NOISE}

void main() {
  float unit = uUnit;
  vec2 p = gl_FragCoord.xy / unit * 2.4;
  float h = fbm(p + vec2(uTime * 0.018, uTime * 0.011)) + 0.35 * fbm(p * 0.5 - uTime * 0.01);

  vec2 dm = (gl_FragCoord.xy - uMouse.xy) / unit;
  h += uMouse.z * 0.22 * exp(-dot(dm, dm) * 14.0);

  float v = h * 16.0;
  float dist = abs(fract(v - 0.5) - 0.5);
  float w = fwidth(v);
  float line = 1.0 - smoothstep(0.0, w * 1.1, dist);
  float level = floor(v + 0.5);
  float index = mod(level, 5.0) < 0.5 ? 1.8 : 1.0;
  float alpha = clamp(line * uAlpha * index, 0.0, 1.0);
  gl_FragColor = vec4(uColor * alpha, alpha);
}
`

const TOUCH = "(hover: none), (pointer: coarse)"
const TOUCH_UNIT = 820
const TOUCH_INK = 0.5

let kept = null

function lineSheet(width, height, density) {
  const key = [width, height, density].join()
  if (kept === null || kept.key !== key) kept = { key: key, sheet: drawSheet(width, height, density) }
  return kept.sheet
}

function drawSheet(width, height, density) {
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(width * density)
  canvas.height = Math.round(height * density)
  const shader = fullscreenShader(canvas, FRAGMENT, { derivatives: true })
  if (!shader) return null
  const gl = shader.gl
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.uniform2f(shader.uniform("uRes"), canvas.width, canvas.height)
  gl.uniform1f(shader.uniform("uUnit"), TOUCH_UNIT * density)
  gl.uniform1f(shader.uniform("uTime"), 12)
  gl.uniform3f(shader.uniform("uMouse"), 0, 0, 0)
  gl.uniform3f(shader.uniform("uColor"), 1, 1, 1)
  gl.uniform1f(shader.uniform("uAlpha"), TOUCH_INK)
  shader.draw()

  const sheet = document.createElement("canvas")
  sheet.width = canvas.width
  sheet.height = canvas.height
  sheet.getContext("2d").drawImage(canvas, 0, 0)
  const lose = gl.getExtension("WEBGL_lose_context")
  if (lose) lose.loseContext()
  return sheet
}

function stillLines(element, look) {
  const context = element.getContext("2d")
  let sheet = null
  let width = 0
  let drawn = ""

  function build() {
    if (element.clientWidth === 0 || element.clientWidth === width) return
    width = element.clientWidth
    sheet = lineSheet(width, element.clientHeight, Math.min(window.devicePixelRatio || 1, 2))
    if (!sheet) return
    element.width = sheet.width
    element.height = sheet.height
    drawn = ""
  }

  function render() {
    if (!sheet || covered()) return
    const colour = "rgb(" + Math.round(look.r * 255) + ", " + Math.round(look.g * 255) + ", " + Math.round(look.b * 255) + ")"
    if (colour + look.alpha === drawn) return
    drawn = colour + look.alpha
    context.clearRect(0, 0, element.width, element.height)
    context.globalAlpha = look.alpha / TOUCH_INK
    context.drawImage(sheet, 0, 0)
    context.globalAlpha = 1
    context.globalCompositeOperation = "source-in"
    context.fillStyle = colour
    context.fillRect(0, 0, element.width, element.height)
    context.globalCompositeOperation = "source-over"
  }

  build()
  const resizer = new ResizeObserver(build)
  resizer.observe(element)
  gsap.ticker.add(render)
  return function () {
    gsap.ticker.remove(render)
    resizer.disconnect()
  }
}

function livingLines(element, look) {
  const shader = fullscreenShader(element, FRAGMENT, { derivatives: true })
  if (!shader) return function () {}
  const gl = shader.gl
  const stopSizing = autoSize(element, gl, 0.75)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const mouse = { x: 0, y: 0, strength: 0, target: 0 }
  function move(event) {
    const pixels = element.width / element.clientWidth
    mouse.x = event.clientX * pixels
    mouse.y = (element.clientHeight - event.clientY) * pixels
    mouse.target = 1
  }
  function leave() {
    mouse.target = 0
  }

  let time = 12
  let odd = false
  function render(now, deltaMs) {
    if (covered()) return
    odd = !odd
    if (odd && mouse.strength < 0.02 && mouse.target === 0) {
      if (!reduce) time = time + Math.min(deltaMs, 50) / 1000
      return
    }
    if (!reduce) time = time + Math.min(deltaMs, 50) / 1000
    mouse.strength = mouse.strength + (mouse.target - mouse.strength) * 0.05
    gl.uniform2f(shader.uniform("uRes"), element.width, element.height)
    gl.uniform1f(shader.uniform("uUnit"), Math.min(element.width, element.height))
    gl.uniform1f(shader.uniform("uTime"), time)
    gl.uniform3f(shader.uniform("uMouse"), mouse.x, mouse.y, mouse.strength)
    gl.uniform3f(shader.uniform("uColor"), look.r, look.g, look.b)
    gl.uniform1f(shader.uniform("uAlpha"), look.alpha)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    shader.draw()
  }

  gsap.ticker.add(render)
  window.addEventListener("pointermove", move, { passive: true })
  document.documentElement.addEventListener("pointerleave", leave)
  return function () {
    gsap.ticker.remove(render)
    stopSizing()
    window.removeEventListener("pointermove", move)
    document.documentElement.removeEventListener("pointerleave", leave)
  }
}

export default function ContourLines() {
  const canvas = useRef(null)

  useEffect(function () {
    const look = { r: CONTOURS.paper.r, g: CONTOURS.paper.g, b: CONTOURS.paper.b, alpha: CONTOURS.paper.alpha }
    function onTheme(event) {
      const next = CONTOURS[event.detail]
      if (!next) return
      gsap.to(look, { r: next.r, g: next.g, b: next.b, alpha: next.alpha, duration: 0.9, ease: "power2.out", overwrite: true })
    }
    window.addEventListener("themechange", onTheme)

    let draw = livingLines
    if (window.matchMedia(TOUCH).matches) draw = stillLines
    const stop = draw(canvas.current, look)

    return function () {
      stop()
      gsap.killTweensOf(look)
      window.removeEventListener("themechange", onTheme)
    }
  }, [])

  return <canvas ref={canvas} className={s.lines} aria-hidden="true" />
}
