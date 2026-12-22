"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { isHome } from "@/components/Exposure"
import HoldButton from "@/components/HoldButton"
import { shownIn } from "@/motion/shown"
import s from "./FloatingHold.module.css"

const AWAY = 160

export default function FloatingHold({ text }) {
  const root = useRef(null)
  const pathname = usePathname()

  useEffect(
    function () {
      if (!root.current) return
      const element = root.current
      const visible = new Set()

      function watch(entries) {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        element.dataset.hidden = String(visible.size > 0)
      }

      const small = window.matchMedia("(max-width: 767px)")
      function compact() {
        element.dataset.compact = String(small.matches && window.scrollY > AWAY)
      }
      compact()
      window.addEventListener("scroll", compact, { passive: true })
      small.addEventListener("change", compact)

      element.dataset.hidden = "false"
      const observer = new IntersectionObserver(watch)
      for (const footer of shownIn(document, "footer")) {
        observer.observe(footer)
      }
      return function () {
        observer.disconnect()
        window.removeEventListener("scroll", compact)
        small.removeEventListener("change", compact)
      }
    },
    [pathname],
  )

  if (isHome(pathname)) return null

  return (
    <div ref={root} className={s.floating}>
      <HoldButton text={text} />
    </div>
  )
}
