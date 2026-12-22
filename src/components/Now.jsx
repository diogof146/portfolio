import { Suspense } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import LatestPush from "@/components/LatestPush"
import NextExam from "@/components/NextExam"
import NowNotes from "@/components/NowNotes"
import s from "./Now.module.css"

export default function Now({ lang, title, text, aboutHref, aboutTitle }) {
  return (
    <section id="now" className={s.now} data-theme="ink">
      <div className="section-head">
        <h2 className="display section-title" data-reveal="title">
          {title}
        </h2>
      </div>

      <div className={s.grid}>
        <div data-reveal="up">
          <Suspense fallback={null}>
            <NowNotes lang={lang} />
          </Suspense>
        </div>

        <div className={s.live}>
          <div className={s.push} data-reveal="up">
            <Suspense fallback={null}>
              <LatestPush text={text.latestPush} lang={lang} />
            </Suspense>
          </div>
          <Suspense fallback={null}>
            <NextExam text={text.nextExam} lang={lang} />
          </Suspense>
          <Link className={s.item} href={aboutHref} data-reveal="up">
            <span className="mono muted">{aboutTitle}</span>
            <b>{text.offTheClock}</b>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
