const QUIET = 140

let scrolledAt = -QUIET
let listening = false

function noteScroll() {
  scrolledAt = performance.now()
}

export function whenStill(run) {
  if (!listening) {
    listening = true
    window.addEventListener("scroll", noteScroll, { passive: true })
  }

  let timer = null
  function check() {
    const left = QUIET - (performance.now() - scrolledAt)
    if (left <= 0) {
      run()
    } else {
      timer = setTimeout(check, left)
    }
  }
  timer = setTimeout(check, 0)

  return function () {
    clearTimeout(timer)
  }
}
