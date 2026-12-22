import gsap from "gsap"
import { shownIn } from "@/motion/shown"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

function onScreen(el, start) {
  return { trigger: el, start: start, once: true }
}

function delayOf(el) {
  return Number(el.dataset.delay || 0)
}

function revealUp(el) {
  gsap.from(el, {
    y: 28,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: delayOf(el),
    scrollTrigger: onScreen(el, "top 94%"),
  })
}

function revealRule(el) {
  gsap.from(el, {
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1.3,
    ease: "expo.out",
    scrollTrigger: onScreen(el, "top 94%"),
  })
}

function revealLines(el) {
  SplitText.create(el, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: onScreen(el, "top 88%"),
      })
    },
  })
}

function revealChars(el) {
  SplitText.create(el, {
    type: "lines,words,chars", wordsClass: "split-word",
    mask: "lines",
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.chars, {
        yPercent: 120,
        rotate: 6,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.025,
        delay: delayOf(el),
        scrollTrigger: onScreen(el, "top 88%"),
      })
    },
  })
}

function revealFade(el) {
  SplitText.create(el, {
    type: "lines",
    aria: "none",
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        y: 18,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.07,
        delay: delayOf(el),
        scrollTrigger: onScreen(el, "top 92%"),
      })
    },
  })
}

function revealFill(el) {
  SplitText.create(el, {
    type: "words",
    aria: "none",
    autoSplit: true,
    onSplit(self) {
      return gsap.fromTo(
        self.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      )
    },
  })
}

function buildTitleTimeline(chars, stretch) {
  gsap.set(chars, { transformPerspective: 700, transformOrigin: "50% 100%" })
  for (const char of chars) {
    char.style.setProperty("color", "color-mix(in srgb, var(--cyan) calc(var(--k, 0) * 100%), currentColor)")
  }

  const from = { yPercent: 110, rotationX: -75, duration: 1.1, ease: "expo.out", stagger: 0.035 }
  if (stretch) from.scaleX = 0.6

  const timeline = gsap.timeline({ paused: true })
  timeline.from(chars, from)
  timeline.fromTo(chars, { "--k": 1 }, { "--k": 0, duration: 1.3, ease: "power2.out", stagger: 0.035 }, 0.1)
  timeline.progress(0)
  return timeline
}

function watchTitle(el, timeline) {
  let played = false

  const play = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && !played) {
        played = true
        timeline.restart()
      }
    },
    { rootMargin: "-12% 0px -12% 0px" },
  )

  const rewind = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting && played) {
      played = false
      timeline.pause(0)
    }
  })

  play.observe(el)
  rewind.observe(el)
  return [play, rewind]
}

function stopWatching(watchers) {
  for (const watcher of watchers) {
    watcher.disconnect()
  }
}

function revealTitle(el, context, stretch) {
  let watchers = []
  SplitText.create(el, {
    type: "lines,words,chars", wordsClass: "split-word",
    mask: "lines",
    autoSplit: true,
    onSplit(self) {
      stopWatching(watchers)
      let timeline = null
      context.add(function () {
        timeline = buildTitleTimeline(self.chars, stretch)
        watchers = watchTitle(el, timeline)
        return function () {
          stopWatching(watchers)
        }
      })
      return timeline
    },
  })
}

const EXPO = "cubic-bezier(0.16, 1, 0.3, 1)"

function whenSeen(el, margin, play) {
  const observer = new IntersectionObserver(
    function (entries) {
      if (!entries[0].isIntersecting) return
      observer.disconnect()
      play()
    },
    { rootMargin: "0px 0px -" + margin + "% 0px" },
  )
  observer.observe(el)
  return observer
}

function glide(el, targets, from, options) {
  for (const target of targets) {
    Object.assign(target.style, from)
  }
  const to = {}
  for (const key in from) {
    to[key] = "none"
    if (key === "opacity") to[key] = 1
  }

  return whenSeen(el, options.margin, function () {
    if (options.onPlay) options.onPlay()
    for (let i = 0; i < targets.length; i++) {
      for (const key in from) {
        targets[i].style[key] = ""
      }
      const delay = (delayOf(el) + i * (options.stagger || 0)) * 1000
      targets[i].animate([from, to], { duration: options.duration * 1000, delay: delay, easing: EXPO, fill: "backwards" })
    }
  })
}

function split(el, context, options, parts, move) {
  let observer = null
  let played = false
  function onPlay() {
    played = true
  }
  SplitText.create(el, {
    ...options,
    autoSplit: true,
    onSplit(self) {
      if (observer) observer.disconnect()
      if (!played) observer = move(self[parts], onPlay)
    },
  })
  context.add(function () {
    return function () {
      if (observer) observer.disconnect()
    }
  })
}

function touchTitle(el, context) {
  split(el, context, { type: "lines,words,chars", wordsClass: "split-word", mask: "lines" }, "chars", function (chars, onPlay) {
    return glide(el, chars, { transform: "translateY(112%)" }, { margin: 10, duration: 0.9, stagger: 0.022, onPlay: onPlay })
  })
}

function touchLines(el, context) {
  split(el, context, { type: "lines", mask: "lines" }, "lines", function (lines, onPlay) {
    return glide(el, lines, { transform: "translateY(110%)" }, { margin: 10, duration: 1, stagger: 0.09, onPlay: onPlay })
  })
}

function touchFade(el, context) {
  split(el, context, { type: "lines", aria: "none" }, "lines", function (lines, onPlay) {
    return glide(el, lines, { transform: "translateY(18px)", opacity: 0 }, { margin: 8, duration: 0.9, stagger: 0.07, onPlay: onPlay })
  })
}

function touchUp(el, context) {
  const observer = glide(el, [el], { transform: "translateY(28px)", opacity: 0 }, { margin: 6, duration: 1 })
  context.add(function () {
    return function () {
      observer.disconnect()
      el.style.transform = ""
      el.style.opacity = ""
    }
  })
}

const REVEALS = {
  title: revealTitle,
  lines: revealLines,
  chars: revealChars,
  fade: revealFade,
  up: revealUp,
  rule: revealRule,
  fill: revealFill,
}

const TOUCH_REVEALS = { ...REVEALS, title: touchTitle, chars: touchTitle, lines: touchLines, fade: touchFade, up: touchUp }

function prepare(el, context, setup) {
  if (el.getBoundingClientRect().top < window.innerHeight) {
    setup()
    return
  }
  const observer = new IntersectionObserver(
    function (entries) {
      if (!entries[0].isIntersecting) return
      observer.disconnect()
      context.add(setup)
    },
    { rootMargin: "120% 0px 120% 0px" },
  )
  observer.observe(el)
  context.add(function () {
    return function () {
      observer.disconnect()
    }
  })
}

export function setupReveals(root) {
  const media = gsap.matchMedia()
  media.add("(prefers-reduced-motion: no-preference)", function (context) {
    const stretch = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    let reveals = REVEALS
    if (window.matchMedia("(pointer: coarse)").matches) reveals = TOUCH_REVEALS
    for (const el of shownIn(root, "[data-reveal]")) {
      const reveal = reveals[el.dataset.reveal]
      if (reveal) {
        prepare(el, context, function () {
          reveal(el, context, stretch)
        })
      }
    }
  })
  document.documentElement.dataset.ready = "true"
  return media
}
