"use client"

import { useEffect, useRef } from "react"
import { whenStill } from "@/motion/still"
import s from "./LoopVideo.module.css"

export default function LoopVideo({ src }) {
  const video = useRef(null)

  useEffect(function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const element = video.current

    function show() {
      element.dataset.on = "true"
    }

    let forget = null
    const onScreen = new IntersectionObserver(function (entries) {
      if (forget) forget()
      if (entries[0].isIntersecting) {
        forget = whenStill(function () {
          element.play().catch(function () {})
        })
      } else {
        element.pause()
      }
    })
    onScreen.observe(element)

    element.addEventListener("playing", show)

    return function () {
      if (forget) forget()
      element.removeEventListener("playing", show)
      onScreen.disconnect()
    }
  }, [])

  return <video ref={video} className={s.video} src={src} muted loop playsInline preload="none" aria-hidden="true" />
}
