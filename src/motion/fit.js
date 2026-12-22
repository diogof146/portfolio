import { shownIn } from "@/motion/shown"

const COPIED = ["fontFamily", "fontSize", "fontWeight", "fontStyle", "fontVariationSettings", "letterSpacing", "textTransform"]

function probeFor(title) {
  const style = getComputedStyle(title.el)
  const probe = document.createElement("div")
  for (const property of COPIED) {
    probe.style[property] = style[property]
  }
  probe.style.position = "absolute"
  probe.style.visibility = "hidden"
  probe.style.whiteSpace = "nowrap"
  probe.style.fontKerning = "none"
  for (const word of title.words) {
    const span = document.createElement("span")
    span.style.display = "inline-block"
    span.textContent = word
    probe.append(span)
  }
  return { title: title, probe: probe, size: parseFloat(style.fontSize), room: roomIn(title.el, style) }
}

function roomIn(el, style) {
  return el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
}

function widest(probe) {
  let width = 0
  for (const span of probe.children) {
    width = Math.max(width, span.getBoundingClientRect().width)
  }
  return width
}

export function fitTitles(root) {
  const titles = []
  for (const el of shownIn(root, ".display[data-reveal], .display[data-fit]")) {
    titles.push({ el: el, words: el.innerText.split(/\s+/) })
  }

  function fitAll() {
    for (const title of titles) title.el.style.fontSize = ""
    const probes = titles.map(probeFor)
    const bench = document.createElement("div")
    for (const item of probes) bench.append(item.probe)
    document.body.append(bench)
    for (const item of probes) item.widest = widest(item.probe)
    bench.remove()
    for (const item of probes) {
      if (item.widest <= item.room) continue
      item.title.el.style.fontSize = Math.floor((item.size * item.room) / item.widest) + "px"
    }
  }

  fitAll()
  document.fonts.addEventListener("loadingdone", fitAll)
  window.addEventListener("resize", fitAll)
  return function () {
    document.fonts.removeEventListener("loadingdone", fitAll)
    window.removeEventListener("resize", fitAll)
  }
}
