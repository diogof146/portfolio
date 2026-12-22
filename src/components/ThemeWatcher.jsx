"use client"

import { usePathname } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { shownIn } from "@/motion/shown"
import { THEMES } from "@/motion/themes"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const STEPS = 4
const fade = { step: 0 }

function fadeColours(theme, duration) {
  const root = document.documentElement
  const current = getComputedStyle(root)
  const between = {}
  for (const key in theme) {
    between[key] = gsap.utils.interpolate(current.getPropertyValue(key).trim(), theme[key])
  }

  let written = 0
  function write() {
    const step = Math.ceil(fade.step)
    if (step === written) return
    written = step
    for (const key in between) {
      root.style.setProperty(key, between[key](step / STEPS))
    }
  }

  gsap.killTweensOf(fade)
  fade.step = 0
  gsap.to(fade, { step: STEPS, duration: duration, ease: "power2.out", onUpdate: write, onComplete: write })
}

export default function ThemeWatcher() {
  const pathname = usePathname()

  useGSAP(
    function () {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      let duration = 0.9
      if (reduce) duration = 0

      function applyTheme(name) {
        const theme = THEMES[name]
        if (!theme) return
        gsap.to(document.body, { backgroundColor: theme["--bg"], duration: duration, ease: "power2.out", overwrite: "auto" })
        fadeColours(theme, duration)
        window.dispatchEvent(new CustomEvent("themechange", { detail: name }))
      }

      for (const el of shownIn(document, "[data-theme]")) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 60%",
          onToggle(self) {
            if (self.isActive) applyTheme(el.dataset.theme)
          },
        })
      }
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return null
}
