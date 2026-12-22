export function shownIn(root, selector) {
  const shown = []
  for (const element of root.querySelectorAll(selector)) {
    if (element.getClientRects().length > 0) shown.push(element)
  }
  return shown
}
