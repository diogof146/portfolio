import { useEffect, useRef } from "react"
import { useTouch } from "./touch"
import s from "../terminal.module.css"

const SWIPE = 30

function directionOf(dx, dy) {
  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0) return "right"
    return "left"
  }
  if (dy > 0) return "down"
  return "up"
}

function isQuit(event, quitKey) {
  if (quitKey === "q") return event.key === "q" || event.key === "Q"
  return event.key === quitKey
}

export default function Frame({
  title,
  touchTitle,
  status,
  quitKey = "q",
  over = false,
  onKey,
  onSwipe,
  onPress,
  onRestart,
  onQuit,
  children,
}) {
  const box = useRef(null)
  const finger = useRef(null)
  const touch = useTouch()

  function fingerDown(event) {
    finger.current = null
    if (event.pointerType === "mouse") return
    finger.current = { x: event.clientX, y: event.clientY, over: over, swiped: false }
    if (onPress) onPress()
  }

  function fingerMove(event) {
    const start = finger.current
    if (!start || start.swiped || !onSwipe) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.hypot(dx, dy) < SWIPE) return
    start.swiped = true
    onSwipe(directionOf(dx, dy))
  }

  function tap() {
    const start = finger.current
    finger.current = null
    if (start && start.over && !start.swiped && onRestart) onRestart()
  }

  useEffect(function () {
    if (!box.current.contains(document.activeElement)) box.current.focus({ preventScroll: true })
  }, [])

  function keyDown(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key === "Escape" && quitKey !== "Escape") return
    event.stopPropagation()
    if (isQuit(event, quitKey)) {
      event.preventDefault()
      onQuit()
      return
    }
    if (onKey) onKey(event)
  }

  function quit(event) {
    event.stopPropagation()
    onQuit()
  }

  let className = s.game
  if (onSwipe || onPress) className = className + " " + s.gestures

  let heading = title + " · " + (quitKey === "q" ? "q" : "esc") + " to quit"
  if (touch) {
    heading = title
    if (touchTitle) heading = touchTitle
  }

  return (
    <div
      ref={box}
      className={className}
      tabIndex={0}
      onKeyDown={keyDown}
      onPointerDown={fingerDown}
      onPointerMove={fingerMove}
      onClick={tap}
      data-no-swipe
    >
      <div className={s.gameHead}>
        <p className={s.dim}>{heading}</p>
        {touch && (
          <button type="button" className={s.gameButton} onClick={quit}>
            quit
          </button>
        )}
      </div>
      {status && <p>{status}</p>}
      {children}
      <p className={s.gameAway}>{touch ? "tap to play" : "click to play"}</p>
    </div>
  )
}
