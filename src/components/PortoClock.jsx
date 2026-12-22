"use client"

import { useEffect, useState } from "react"

let format = null

function timeInPorto() {
  if (format === null) {
    format = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", hour: "2-digit", minute: "2-digit" })
  }
  return format.format(new Date())
}

export default function PortoClock() {
  const [time, setTime] = useState("--:--")

  useEffect(function () {
    function tick() {
      setTime(timeInPorto())
    }
    const first = setTimeout(tick, 400)
    const timer = setInterval(tick, 15000)
    return function () {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [])

  return <time>{time}</time>
}
