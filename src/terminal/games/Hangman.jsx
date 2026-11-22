import { useState } from "react"
import Frame from "./Frame"
import { WORDS } from "./words"
import { useTouch } from "./touch"
import s from "../terminal.module.css"

const MISSES = 6
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

const GALLOWS = [
  ["  +---+", "  |   |", "      |", "      |", "      |", "=======",],
  ["  +---+", "  |   |", "  O   |", "      |", "      |", "======="],
  ["  +---+", "  |   |", "  O   |", "  |   |", "      |", "======="],
  ["  +---+", "  |   |", "  O   |", " /|   |", "      |", "======="],
  ["  +---+", "  |   |", "  O   |", " /|\\  |", "      |", "======="],
  ["  +---+", "  |   |", "  O   |", " /|\\  |", " /    |", "======="],
  ["  +---+", "  |   |", "  O   |", " /|\\  |", " / \\  |", "======="],
]

function newGame() {
  return { word: WORDS[Math.floor(Math.random() * WORDS.length)], guessed: [] }
}

function wrongOf(game) {
  const wrong = []
  for (const letter of game.guessed) {
    if (!game.word.includes(letter)) wrong.push(letter)
  }
  return wrong
}

function shown(game) {
  let text = ""
  for (const letter of game.word) {
    if (letter === " ") text = text + "   "
    else if (game.guessed.includes(letter)) text = text + letter + " "
    else text = text + "_ "
  }
  return text.trimEnd()
}

function solved(game) {
  for (const letter of game.word) {
    if (letter !== " " && !game.guessed.includes(letter)) return false
  }
  return true
}

export default function Hangman({ onQuit }) {
  const [game, setGame] = useState(newGame)
  const touch = useTouch()
  const wrong = wrongOf(game)
  const won = solved(game)
  const lost = wrong.length >= MISSES
  const over = won || lost

  function guess(letter) {
    if (over || game.guessed.includes(letter)) return
    setGame({ ...game, guessed: game.guessed.concat(letter) })
  }

  function restart() {
    setGame(newGame())
  }

  function onKey(event) {
    if (over && event.key === "Enter") {
      restart()
      return
    }
    const letter = event.key.toUpperCase()
    if (letter.length !== 1 || letter < "A" || letter > "Z") return
    guess(letter)
  }

  const letters = []
  for (const letter of ALPHABET) {
    const used = game.guessed.includes(letter)
    let className = s.gameButton + " " + s.letter
    if (used) className = className + " " + s.used
    letters.push(
      <button
        key={letter}
        type="button"
        className={className}
        aria-disabled={used || over}
        onClick={function () {
          guess(letter)
        }}
      >
        {letter}
      </button>,
    )
  }

  let again = "enter"
  if (touch) again = "tap"

  let status = "misses: " + wrong.length + "/" + MISSES
  if (won) status = "you got it! · " + again + " for a new word"
  if (lost) status = "it was " + game.word + " · " + again + " for a new word"

  return (
    <Frame
      title="HANGMAN · One Piece edition · type letters"
      touchTitle="HANGMAN · One Piece edition · tap letters"
      status={status}
      quitKey="Escape"
      over={over}
      onKey={onKey}
      onRestart={restart}
      onQuit={onQuit}
    >
      <div className={s.hangman}>
        <pre className={s.board}>{GALLOWS[Math.min(wrong.length, MISSES)].join("\n")}</pre>
        <div>
          <p className={s.word}>{lost ? game.word : shown(game)}</p>
          {wrong.length > 0 && <p className={s.red}>{wrong.join(" ")}</p>}
        </div>
      </div>
      {touch && <div className={s.letters}>{letters}</div>}
    </Frame>
  )
}
