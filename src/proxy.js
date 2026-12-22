import { NextResponse } from "next/server"
import { defaultLanguage, hasLanguage, languageOf, addLanguage, stripLanguage } from "@/content/lang/languages"
import { findProject } from "@/content/projects"

const ONE_YEAR = 60 * 60 * 24 * 365

function chosenLanguage(request) {
  const saved = request.cookies.get("lang")
  if (saved && hasLanguage(saved.value)) return saved.value
  return defaultLanguage
}

function remember(response, lang) {
  response.cookies.set("lang", lang, { path: "/", maxAge: ONE_YEAR })
  return response
}

const PAGE_CARDS = ["home.png", "about.png", "projects.png"]

function isPicture(path) {
  return path.startsWith("/wall/") || path.startsWith("/og/")
}

function pictureExists(path) {
  const parts = path.split("/").slice(1)
  if (parts[0] === "wall") {
    if (parts.length !== 2 || !parts[1].endsWith(".webp")) return false
    const name = parts[1].slice(0, -5)
    return name === "portrait" || findProject(name) !== null
  }
  if (!hasLanguage(parts[1])) return false
  if (parts.length === 3) return PAGE_CARDS.includes(parts[2])
  return parts.length === 4 && parts[2] === "projects" && parts[3].endsWith(".png") && findProject(parts[3].slice(0, -4)) !== null
}

function isUnknownProject(path) {
  const parts = stripLanguage(path).split("/")
  return parts.length === 3 && parts[1] === "projects" && parts[2] !== "" && findProject(parts[2]) === null
}

export function proxy(request) {
  const url = request.nextUrl.clone()
  const path = url.pathname
  const inUrl = languageOf(path)

  if (isPicture(path)) {
    if (pictureExists(path)) return NextResponse.next()
    return new NextResponse(null, { status: 404 })
  }

  if (isUnknownProject(path)) {
    let lang = inUrl
    if (lang === null) lang = chosenLanguage(request)
    url.pathname = addLanguage(lang, "/not-found")
    return NextResponse.rewrite(url)
  }

  if (inUrl === defaultLanguage) {
    url.pathname = stripLanguage(path)
    return remember(NextResponse.redirect(url), inUrl)
  }

  if (inUrl !== null) {
    return remember(NextResponse.next(), inUrl)
  }

  const lang = chosenLanguage(request)

  if (lang !== defaultLanguage) {
    url.pathname = addLanguage(lang, path)
    return NextResponse.redirect(url)
  }

  url.pathname = addLanguage(defaultLanguage, path)
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)", "/wall/:path*", "/og/:path*"],
}
