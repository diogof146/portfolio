import { getLatestPush } from "@/lib/github"
import s from "./Now.module.css"

const dateOptions = { day: "numeric", month: "short", timeZone: "Europe/Lisbon" }

export default async function LatestPush({ text, lang }) {
  const push = await getLatestPush()
  if (push === null) return null

  const date = new Intl.DateTimeFormat(lang, dateOptions).format(new Date(push.date))

  return (
    <a className={s.item} href={push.url} target="_blank" rel="noreferrer" data-cursor="GitHub">
      <span className="mono muted">{text + " · " + date}</span>
      <b>{push.repo}</b>
      <span className={s.note}>{"“" + push.message + "”"}</span>
    </a>
  )
}
