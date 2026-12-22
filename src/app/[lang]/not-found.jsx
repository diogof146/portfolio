"use client"

import { Suspense, useLayoutEffect } from "react"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { ArrowLeft, ArrowUpRight, SquareTerminal } from "lucide-react"
import { defaultLanguage, hasLanguage, pathFor } from "@/content/lang/languages"
import text from "@/content/lang/not-found.json"
import ContourLines from "@/components/ContourLines"
import Reveals from "@/components/Reveals"
import { OPEN_TERMINAL } from "@/components/TerminalLauncher"
import s from "./not-found.module.css"

function FailedCommand({ error }) {
  const path = usePathname()

  return (
    <>
      <p>
        <span className={s.user}>diogo@porto</span> <span className={s.arrow}>~ ❯</span> <span>{"cd " + path}</span>
      </p>
      <p className={s.error}>{"cd: " + error + ": " + path}</p>
    </>
  )
}

function openTerminal() {
  window.dispatchEvent(new Event(OPEN_TERMINAL))
}

export default function NotFound() {
  const params = useParams()
  let lang = params.lang
  if (!hasLanguage(lang)) lang = defaultLanguage
  const words = text[lang]

  useLayoutEffect(function () {
    const html = document.documentElement
    html.dataset.lost = "true"
    return function () {
      delete html.dataset.lost
    }
  }, [])

  return (
    <>
      <ContourLines theme="ink" />
      <main className={s.page} data-theme="ink" data-lost>
        <span className={"display " + s.code} aria-hidden="true">
          404
        </span>
        <div className={s.content}>
          <h1 className={"display " + s.title} data-reveal="title">
            {words.title}
          </h1>
          <p className="lead" data-reveal="fade" data-delay="0.25">
            {words.lead}
          </p>
          <div className={s.shell} data-reveal="up" data-delay="0.4">
            <Suspense fallback={null}>
              <FailedCommand error={words.error} />
            </Suspense>
          </div>
          <div className={s.links} data-reveal="up" data-delay="0.55">
            <Link className="btn" href={pathFor(lang, "/")}>
              <ArrowLeft size={15} aria-hidden="true" /> {words.back}
            </Link>
            <Link className="btn-ghost" href={pathFor(lang, "/projects")}>
              {words.projects} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button type="button" className="btn-ghost" onClick={openTerminal}>
              {words.terminal} <SquareTerminal size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>
      <Reveals />
    </>
  )
}
