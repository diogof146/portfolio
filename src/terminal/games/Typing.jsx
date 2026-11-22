import { useRef, useState } from "react"
import Frame from "./Frame"
import { QUOTES } from "../commands"
import { useTouch } from "./touch"
import s from "../terminal.module.css"

const MAX_LENGTH = 140
const STRAIGHT = { "‘": "'", "’": "'", "“": '"', "”": '"' }

const TEXTS = []
for (const quote of QUOTES) {
  const words = quote.slice(1, quote.lastIndexOf('"'))
  if (words.length <= MAX_LENGTH) TEXTS.push(words)
}

function newGame() {
  return { text: TEXTS[Math.floor(Math.random() * TEXTS.length)], typed: "", started: null, result: null }
}

function straighten(text) {
  let out = ""
  for (const letter of text) {
    if (STRAIGHT[letter]) out = out + STRAIGHT[letter]
    else out = out + letter
  }
  return out
}

function correctCount(game) {
  let count = 0
  for (let i = 0; i < game.typed.length; i++) {
    if (game.typed[i] === game.text[i]) count = count + 1
  }
  return count
}

function finish(game, now) {
  const minutes = Math.max((now - game.started) / 60000, 1 / 60)
  const correct = correctCount(game)
  return {
    ...game,
    result: {
      wpm: Math.round(correct / 5 / minutes),
      accuracy: Math.round((correct / game.text.length) * 100),
    },
  }
}

function Letter({ game, index }) {
  const letter = game.text[index]
  if (index === game.typed.length && !game.result) return <span className={s.typingCursor}>{letter}</span>
  if (index >= game.typed.length) return <span className={s.faint}>{letter}</span>
  if (game.typed[index] === letter) return <span className={s.fg}>{letter}</span>
  return <span className={s.typo}>{letter}</span>
}

export default function Typing({ onQuit }) {
  const [game, setGame] = useState(newGame)
  const touch = useTouch()
  const field = useRef(null)

  function restart() {
    setGame(newGame())
  }

  function onKey(event) {
    if (game.result) {
      if (event.key === "Enter") restart()
      return
    }
    if (event.target !== field.current && event.key.length === 1) field.current.focus()
  }

  function type(event) {
    if (game.result) return
    const typed = straighten(event.target.value).slice(0, game.text.length)
    const now = Date.now()
    let started = game.started
    if (started === null) started = now
    const next = { ...game, typed: typed, started: started }
    if (typed.length === game.text.length) setGame(finish(next, now))
    else setGame(next)
  }

  function keepAtEnd(event) {
    const box = event.target
    const end = box.value.length
    if (box.selectionStart !== end || box.selectionEnd !== end) box.setSelectionRange(end, end)
  }

  function noPaste(event) {
    event.preventDefault()
  }

  let again = "enter"
  if (touch) again = "tap"

  let status = "start typing, the clock starts on your first key"
  if (touch) status = "tap the quote to type, the clock starts on your first letter"
  if (game.started !== null) status = game.typed.length + " / " + game.text.length
  if (game.result) status = game.result.wpm + " wpm · " + game.result.accuracy + "% accuracy · " + again + " for another"

  const letters = []
  for (let i = 0; i < game.text.length; i++) letters.push(<Letter key={i} game={game} index={i} />)

  return (
    <Frame
      title="TYPING TEST"
      status={status}
      quitKey="Escape"
      over={game.result !== null}
      onKey={onKey}
      onRestart={restart}
      onQuit={onQuit}
    >
      <div className={s.typingBox}>
        <p className={s.typingText}>{letters}</p>
        <input
          ref={field}
          className={s.typingField}
          value={game.typed}
          onChange={type}
          onSelect={keepAtEnd}
          onPaste={noPaste}
          maxLength={game.text.length}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Type the quote"
        />
      </div>
    </Frame>
  )
}
