"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import s from "./ProjectVideo.module.css"

export default function ProjectVideo({ src, poster, label, sound, soundOn, soundOff }) {
  const video = useRef(null)
  const held = useRef(false)
  const [muted, setMuted] = useState(true)

  function toggleSound() {
    const element = video.current
    element.muted = !muted
    setMuted(!muted)
    if (muted && element.paused) {
      held.current = false
      element.play().catch(function () {})
    }
  }

  function toggle() {
    const element = video.current
    if (element.paused) {
      held.current = false
      element.play().catch(function () {})
    } else {
      held.current = true
      element.pause()
    }
  }

  function fullscreen() {
    const element = video.current
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else if (element.requestFullscreen) {
      element.requestFullscreen()
    } else if (element.webkitEnterFullscreen) {
      element.webkitEnterFullscreen()
    }
  }

  function onKey(event) {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault()
      toggle()
    }
    if (event.key === "f") fullscreen()
  }

  useEffect(function () {
    const element = video.current
    return function () {
      element.pause()
      element.muted = true
      setMuted(true)
    }
  }, [])

  useEffect(function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const element = video.current

    const observer = new IntersectionObserver(
      function (entries) {
        for (const entry of entries) {
          if (held.current) continue
          if (entry.isIntersecting) {
            element.play().catch(function () {})
          } else {
            element.pause()
          }
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(element)
    return function () {
      observer.disconnect()
    }
  }, [])

  const player = (
    <video
      ref={video}
      className={s.video}
      src={src}
      poster={poster}
      aria-label={label}
      tabIndex={0}
      onClick={toggle}
      onDoubleClick={fullscreen}
      onKeyDown={onKey}
      muted
      loop
      playsInline
      preload="metadata"
    />
  )

  if (!sound) return player

  let soundLabel = soundOn
  let SoundIcon = VolumeX
  if (!muted) {
    soundLabel = soundOff
    SoundIcon = Volume2
  }

  return (
    <div className={s.frame}>
      {player}
      <button type="button" className={"mono " + s.sound} onClick={toggleSound} aria-pressed={!muted}>
        <SoundIcon size={14} aria-hidden="true" />
        {soundLabel}
      </button>
    </div>
  )
}
