"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { setupReveals } from "@/motion/reveals"
import { fitTitles } from "@/motion/fit"

const AFTER_ARRIVAL = 1500

export default function Reveals() {
  const undo = useRef(null)

  useLayoutEffect(function () {
    if (undo.current) undo.current()

    let stopFitting = null
    const context = gsap.context(function () {
      stopFitting = fitTitles(document.body)
      setupReveals(document.body)
    })

    return function () {
      const timer = setTimeout(finish, AFTER_ARRIVAL)
      function finish() {
        clearTimeout(timer)
        undo.current = null
        stopFitting()
        context.revert()
      }
      undo.current = finish
    }
  }, [])

  return null
}
