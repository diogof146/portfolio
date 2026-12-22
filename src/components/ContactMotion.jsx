"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { useLenis } from "lenis/react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

function parts() {
  const stage = document.querySelector("[data-contact-stage]")
  return {
    section: stage.closest("section"),
    stage: stage,
    lean: stage.querySelector("[data-wall-lean]"),
    wall: stage.querySelector("[data-wall]"),
    tiles: stage.querySelectorAll("[data-tile]"),
    banner: stage.querySelector("[data-wall-banner]"),
    shade: stage.querySelector("[data-shade]"),
    card: stage.querySelector("[data-contact-card]"),
    cardBack: stage.querySelector("[data-card-back]"),
    head: stage.querySelector("[data-contact-head]"),
    body: stage.querySelector("[data-contact-body]"),
    foot: stage.querySelector("footer"),
  }
}

function headlineFillingScreen(p) {
  const head = p.head
  const card = p.card
  const stage = p.stage
  return {
    x: stage.clientWidth / 2 - (card.offsetLeft + head.offsetLeft + head.offsetWidth / 2),
    y: stage.clientHeight / 2 - (card.offsetTop + head.offsetTop + head.offsetHeight / 2),
    scale: Math.min((stage.clientWidth * 0.86) / head.offsetWidth, (stage.clientHeight * 0.5) / head.offsetHeight),
  }
}

function takeover(p) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: p.stage,
      start: "top top",
      end: "+=150%",
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      refreshPriority: 1,
    },
  })

  timeline.fromTo(
    p.wall,
    { rotationX: 62, rotation: -24, scale: 1.7, yPercent: 14 },
    { rotationX: 16, rotation: -7, scale: 1.08, yPercent: 0, ease: "power2.out", duration: 0.75 },
    0,
  )
  timeline.fromTo(
    p.tiles,
    {
      z: function () {
        return gsap.utils.random(-2600, -1200)
      },
      rotationY: function () {
        return gsap.utils.random(-110, 110)
      },
      rotationX: function () {
        return gsap.utils.random(-45, 45)
      },
      autoAlpha: 0,
      filter: "blur(14px)",
    },
    {
      z: 0,
      rotationY: 0,
      rotationX: 0,
      autoAlpha: 1,
      filter: "blur(0px)",
      ease: "power3.out",
      duration: 0.5,
      stagger: { amount: 0.3, from: "center", grid: "auto" },
    },
    0,
  )
  timeline.fromTo(p.shade, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.35)
  timeline.fromTo(
    p.head,
    {
      x: function () {
        return headlineFillingScreen(p).x
      },
      y: function () {
        return headlineFillingScreen(p).y
      },
      scale: function () {
        return headlineFillingScreen(p).scale
      },
    },
    { x: 0, y: 0, scale: 1, ease: "power3.inOut", duration: 0.4 },
    0.4,
  )
  timeline.fromTo(p.cardBack, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, ease: "power2.out", duration: 0.25 }, 0.66)
  timeline.fromTo(p.body.children, { opacity: 0, y: 36 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.25, stagger: 0.06 }, 0.72)
  timeline.fromTo(p.foot, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.92)
  return timeline.scrollTrigger
}

function showOnFocus(p, pin) {
  function show(event) {
    const inside = p.body.contains(event.target) || p.foot.contains(event.target)
    if (inside && window.scrollY < pin.end) window.scrollTo(0, pin.end)
  }

  p.section.addEventListener("focusin", show)
  return function () {
    p.section.removeEventListener("focusin", show)
  }
}

const LANDING = "cubic-bezier(0.22, 0.75, 0.35, 1)"
const WALL_FAR = "rotateX(48deg) rotate(-22deg) scale(1.35)"
const WALL_HOME = "rotateX(14deg) rotate(-7deg) scale(1.04)"

function flight() {
  const depth = gsap.utils.random(-1500, -600, 1)
  const turnY = gsap.utils.random(-130, 130, 1)
  const turnX = gsap.utils.random(-60, 60, 1)
  return "translate3d(0, 0, " + depth + "px) rotateY(" + turnY + "deg) rotateX(" + turnX + "deg)"
}

const FLIGHT = 1100
const GAP = 45
const BACK = -1.5
const STILL = 260

function bothWays(animations) {
  let on = false
  for (const animation of animations) animation.pause()

  function go(rate) {
    for (const animation of animations) {
      const end = animation.effect.getComputedTiming().endTime
      if (rate < 0 && animation.currentTime > end - STILL) animation.currentTime = end - STILL
      animation.playbackRate = rate
      animation.play()
    }
  }

  return {
    forward: function () {
      if (on) return
      on = true
      go(1)
    },
    back: function () {
      if (!on) return
      on = false
      go(BACK)
    },
    cancel: function () {
      for (const animation of animations) animation.cancel()
    },
  }
}

function assemble(p) {
  const tiles = []
  for (const tile of p.tiles) {
    if (tile.offsetParent !== null) tiles.push(tile)
  }

  function loadPictures() {
    for (const tile of tiles) {
      const picture = tile.querySelector("img")
      picture.loading = "eager"
      picture.decode().catch(function () {})
    }
  }

  const last = (tiles.length - 1) * GAP
  const whole = last + FLIGHT
  const landing = [p.wall.animate([{ transform: WALL_FAR }, { transform: WALL_HOME }], { duration: whole, easing: LANDING, fill: "both" })]
  const order = gsap.utils.shuffle(tiles.slice())
  for (let i = 0; i < order.length; i++) {
    const frames = [
      { opacity: 0, transform: flight() },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)" },
    ]
    landing.push(order[i].animate(frames, { duration: FLIGHT, delay: i * GAP, endDelay: last - i * GAP, easing: LANDING, fill: "both" }))
  }
  const wall = bothWays(landing)

  const rise = [
    { opacity: 0, transform: "translate3d(0, 70px, 0)" },
    { opacity: 1, transform: "translate3d(0, 0, 0)" },
  ]
  const banner = bothWays([p.banner.animate(rise, { duration: 900, delay: 200, easing: LANDING, fill: "both" })])

  function both() {
    wall.forward()
    banner.forward()
  }
  function neither() {
    wall.back()
    banner.back()
  }

  ScrollTrigger.create({ trigger: p.section, start: "top 250%", once: true, onEnter: loadPictures })
  ScrollTrigger.create({ trigger: p.section, start: "top 15%", onEnter: both, onLeaveBack: neither })
  ScrollTrigger.create({ trigger: p.section, start: "top -30%", onEnter: both, onLeaveBack: neither })
  ScrollTrigger.create({ trigger: p.section, start: "top -62%", onEnter: banner.back, onLeaveBack: banner.forward })

  return function () {
    wall.cancel()
    banner.cancel()
  }
}

function followPointer(p) {
  const moveX = gsap.quickTo(p.lean, "x", { duration: 0.6, ease: "power3" })
  const moveY = gsap.quickTo(p.lean, "y", { duration: 0.6, ease: "power3" })
  const turnY = gsap.quickTo(p.lean, "rotationY", { duration: 0.8, ease: "power3" })
  const turnX = gsap.quickTo(p.lean, "rotationX", { duration: 0.8, ease: "power3" })

  function follow(event) {
    const x = event.clientX / window.innerWidth - 0.5
    const y = event.clientY / window.innerHeight - 0.5
    moveX(x * 110)
    moveY(y * 80)
    turnY(x * 12)
    turnX(y * -9)
  }

  p.section.addEventListener("pointermove", follow)
  return function () {
    p.section.removeEventListener("pointermove", follow)
  }
}

function drift(p) {
  const still = "translate3d(0, 0, 0) rotateY(0deg)"
  const moved = "translate3d(26px, -18px, 0) rotateY(6deg)"
  const loop = p.lean.animate([{ transform: still }, { transform: moved }], { duration: 5000, easing: "ease-in-out", direction: "alternate", iterations: Infinity })
  loop.pause()
  ScrollTrigger.create({
    trigger: p.section,
    start: "top bottom",
    end: "bottom top",
    onToggle: function (self) {
      if (self.isActive) loop.play()
      else loop.pause()
    },
  })
  return function () {
    loop.cancel()
  }
}

function easeInOut(t) {
  if (t < 0.5) return 4 * t * t * t
  return 1 - Math.pow(-2 * t + 2, 3) / 2
}

function easeOut(t) {
  return Math.sin((t * Math.PI) / 2)
}

function goToContact(lenis, pin) {
  function playThrough() {
    lenis.scrollTo(pin.end, { duration: 2.6 * (1 - pin.progress), easing: easeOut })
  }

  if (lenis.scroll >= pin.start) {
    playThrough()
    return
  }
  let duration = 1.6
  if (pin.start - lenis.scroll < window.innerHeight) duration = 0.5
  lenis.scrollTo(pin.start, { duration: duration, easing: easeInOut, onComplete: playThrough })
}

export default function ContactMotion() {
  const pin = useRef(null)
  const lenis = useLenis()

  useGSAP(function () {
    const p = parts()

    const media = gsap.matchMedia()
    media.add("(min-width: 768px), (prefers-reduced-motion: reduce)", function () {
      gsap.set(p.wall, { rotationX: 16, rotation: -7, scale: 1.08 })
    })
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", function () {
      pin.current = takeover(p)
      const stopShowing = showOnFocus(p, pin.current)
      return function () {
        stopShowing()
        pin.current = null
      }
    })

    media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", function () {
      return assemble(p)
    })

    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", function () {
      return followPointer(p)
    })

    media.add("(hover: none) and (prefers-reduced-motion: no-preference), (pointer: coarse) and (prefers-reduced-motion: no-preference)", function () {
      return drift(p)
    })
  })

  useEffect(
    function () {
      if (!lenis) return

      function onClick(event) {
        if (!(event.target instanceof Element)) return
        const link = event.target.closest('a[href="#contact"]')
        if (!link) return
        event.preventDefault()
        event.stopPropagation()
        if (pin.current) {
          goToContact(lenis, pin.current)
        } else {
          lenis.scrollTo("[data-contact-card]", { offset: -40, duration: 2 })
        }
      }

      window.addEventListener("click", onClick, true)
      return function () {
        window.removeEventListener("click", onClick, true)
      }
    },
    [lenis],
  )

  useEffect(
    function () {
      if (!lenis || window.location.hash !== "#contact") return

      let quiet = null
      const limit = setTimeout(arrive, 3000)
      const observer = new ResizeObserver(function () {
        clearTimeout(quiet)
        quiet = setTimeout(arrive, 300)
      })
      observer.observe(document.body)
      window.addEventListener("wheel", stop, { passive: true })
      window.addEventListener("touchstart", stop, { passive: true })

      function stop() {
        observer.disconnect()
        clearTimeout(quiet)
        clearTimeout(limit)
        window.removeEventListener("wheel", stop)
        window.removeEventListener("touchstart", stop)
      }

      function arrive() {
        stop()
        ScrollTrigger.refresh()
        if (pin.current) {
          goToContact(lenis, pin.current)
        } else {
          lenis.scrollTo("#contact", { immediate: true })
        }
      }

      return stop
    },
    [lenis],
  )

  return null
}
