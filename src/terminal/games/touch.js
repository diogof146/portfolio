import { useSyncExternalStore } from "react"

const TOUCH = "(hover: none), (pointer: coarse)"

function watchTouch(onChange) {
  const query = window.matchMedia(TOUCH)
  query.addEventListener("change", onChange)
  return function () {
    query.removeEventListener("change", onChange)
  }
}

function readTouch() {
  return window.matchMedia(TOUCH).matches
}

function readTouchOnServer() {
  return false
}

export function useTouch() {
  return useSyncExternalStore(watchTouch, readTouch, readTouchOnServer)
}
