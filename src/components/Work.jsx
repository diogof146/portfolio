import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { pathFor } from "@/content/lang/languages"
import Print from "@/components/Print"
import InkLayer from "@/components/InkLayer"
import LoopVideo from "@/components/LoopVideo"
import WorkStrip from "@/components/WorkStrip"
import s from "./Work.module.css"

const STACK_SHOWN = 3

function shortStack(stack) {
  const shown = stack.slice(0, STACK_SHOWN).join(" · ")
  const hidden = stack.length - STACK_SHOWN
  if (hidden <= 0) return shown
  return shown + " +" + hidden
}

export default function Work({ lang, title, text, allProjects, projects, projectText }) {
  return (
    <section id="work" className={s.work} data-theme="paper">
      <div className={"section-head " + s.head}>
        <h2 className="display section-title" data-reveal="title">
          {title}
        </h2>
        <p className="body-text" data-reveal="fade">
          {text.intro}
        </p>
      </div>

      <WorkStrip hint={text.swipe}>
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={pathFor(lang, "/projects/" + project.slug)}
            className={s.card}
            data-card
            data-cursor={text.view}
          >
            <div className={"mono " + s.meta}>
              <span>{project.year}</span>
              <span>{projectText.kinds[project.kind]}</span>
            </div>
            <div className={s.picture}>
              <Print src={project.image} sizes="(min-width: 1100px) 460px, 78vw">
                <InkLayer />
                {project.loop && <LoopVideo src={project.loop} />}
              </Print>
            </div>
            <div className={s.title}>
              {project.title}
              <ArrowUpRight size={22} aria-hidden="true" />
            </div>
            <div className={"mono " + s.stack}>{shortStack(project.stack)}</div>
          </Link>
        ))}
        <Link href={pathFor(lang, "/projects")} className={s.allCard}>
          <span className="mono">{text.archive}</span>
          <b className="display">{allProjects}</b>
          <ArrowUpRight size={36} aria-hidden="true" />
        </Link>
      </WorkStrip>
    </section>
  )
}
