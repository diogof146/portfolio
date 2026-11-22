import { useState } from "react"
import Frame from "./Frame"
import { useTouch } from "./touch"
import s from "../terminal.module.css"

const KEYS = { r: "rock", p: "paper", s: "scissors" }
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" }
const NAMES = ["rock", "paper", "scissors"]
const COLOURS = { win: s.green, lose: s.red, draw: s.amber }

function play(player) {
  const cpu = NAMES[Math.floor(Math.random() * NAMES.length)]
  let result = "lose"
  if (player === cpu) result = "draw"
  else if (BEATS[player] === cpu) result = "win"
  return { player: player, cpu: cpu, result: result }
}

function scoreOf(rounds) {
  const score = { win: 0, lose: 0, draw: 0 }
  for (const round of rounds) score[round.result] = score[round.result] + 1
  return "W:" + score.win + " L:" + score.lose + " D:" + score.draw
}

export default function Rps({ onQuit }) {
  const [rounds, setRounds] = useState([])
  const touch = useTouch()

  function choose(player) {
    setRounds(rounds.concat(play(player)))
  }

  function onKey(event) {
    const player = KEYS[event.key]
    if (!player) return
    choose(player)
  }

  const choices = []
  for (const name of NAMES) {
    choices.push(
      <button
        key={name}
        type="button"
        className={s.gameButton}
        onClick={function () {
          choose(name)
        }}
      >
        {name}
      </button>,
    )
  }

  let hint = "press r, p or s to play"
  if (touch) hint = "pick one to play"

  return (
    <Frame title="RPS · r = rock, p = paper, s = scissors" touchTitle="RPS" status={scoreOf(rounds)} onKey={onKey} onQuit={onQuit}>
      {touch && <div className={s.choices}>{choices}</div>}
      {rounds.length === 0 && <p className={s.dim}>{hint}</p>}
      {rounds.map(function (round, index) {
        return (
          <p key={index} className={COLOURS[round.result]}>
            {"you " + round.player + " vs cpu " + round.cpu + " → " + round.result.toUpperCase()}
          </p>
        )
      })}
    </Frame>
  )
}
