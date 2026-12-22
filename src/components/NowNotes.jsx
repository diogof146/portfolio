import { getNow } from "@/lib/gist"
import s from "./Now.module.css"

export default async function NowNotes({ lang }) {
  const notes = await getNow(lang)
  if (notes === null) return null

  return (
    <ul className={s.notes}>
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  )
}
