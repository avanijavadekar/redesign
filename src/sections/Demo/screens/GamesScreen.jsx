import { useState, useEffect } from 'react'
import useKept from './useKept.js'
import s from './Play.module.css'

// Simulated players. No accounts, messages or locations are involved.
const games = [
  { id: 'three', name: 'Three in a Row', about: 'Line up three marks' },
  { id: 'rps', name: 'Rock Paper Scissors', about: 'One quick throw' },
]
const chats = ['Good luck!', 'Nice move', 'Good game', 'Rematch?']
const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
const hands = ['Rock', 'Paper', 'Scissors']
const winner = (b) => lines.map(([x, y, z]) => (b[x] && b[x] === b[y] && b[x] === b[z] ? b[x] : null)).find(Boolean)

// The simulated opponent wins if it can, otherwise takes the next good square.
const reply = (b) => {
  const free = [4, 0, 2, 6, 8, 1, 3, 5, 7].filter((i) => !b[i])
  return free.find((i) => winner(b.map((v, j) => (j === i ? 'O' : v)))) ?? free[0]
}

export default function GamesScreen() {
  const [game, setGame] = useState(null)
  const [mode, setMode] = useState(null)
  const [stage, setStage] = useState('home')
  const [ready, setReady] = useState(false)
  const [board, setBoard] = useState(Array(9).fill(null))
  const [throws, setThrows] = useState(null)
  const [said, setSaid] = useState('')
  const [notice, setNotice] = useState('')
  const [requested, setRequested] = useState(false)
  const [blocked, setBlocked] = useKept('blocked', [])
  const [matching, setMatching] = useKept('matching', false)

  const pool = mode === 'private' ? ['Maya', 'Kabir'] : ['InkOtter', 'PlumComet']
  const rival = pool.find((p) => !blocked.includes(p))

  useEffect(() => {
    if (stage !== 'lobby') return
    const timer = setTimeout(() => setReady(true), 1500)
    return () => clearTimeout(timer)
  }, [stage])

  const fresh = () => { setBoard(Array(9).fill(null)); setThrows(null); setSaid(''); setRequested(false) }
  const enter = (m) => { fresh(); setMode(m); setReady(false); setNotice(''); setStage('lobby') }
  const home = (text = '') => { setStage('home'); setNotice(text) }

  const move = (i) => {
    const b = board.map((v, j) => (j === i ? 'X' : v))
    if (!winner(b) && b.includes(null)) b[reply(b)] = 'O'
    setBoard(b)
  }

  const won = winner(board)
  let result = won ? (won === 'X' ? 'You win!' : `${rival} wins`) : board.includes(null) ? null : 'A draw'
  if (game?.id === 'rps') {
    const diff = throws && (throws[0] - throws[1] + 3) % 3
    result = throws && (diff === 0 ? 'A draw' : diff === 1 ? 'You win!' : `${rival} wins`)
  }

  if (stage === 'home') {
    return (
      <div className={s.page}>
        <h3>Games</h3>
        <p role="status" className={s.note}>{notice}</p>
        {games.map((g) => (
          <button key={g.id} type="button" className={s.game} aria-pressed={game?.id === g.id} onClick={() => setGame(g)}>
            <strong>{g.name}</strong><small>{g.about}</small>
          </button>
        ))}
        <button type="button" className={s.primary} disabled={!game} onClick={() => enter('private')}>Private room with friends</button>
        <label className={s.between}>
          Allow matchmaking with new players
          <input type="checkbox" checked={matching} onChange={() => setMatching(!matching)} />
        </label>
        <button type="button" className={s.outline} disabled={!game || !matching} onClick={() => enter('match')}>Find a match</button>
        <p className={s.note}>No location sharing, direct messages or automatic follows.</p>
      </div>
    )
  }

  if (!rival) {
    return (
      <div className={s.page}>
        <h3>No players available</h3>
        <p>You have blocked everyone in this sample list.</p>
        <button type="button" className={s.primary} onClick={() => setBlocked([])}>Unblock all</button>
        <button type="button" className={s.link} onClick={() => home()}>Back to Games</button>
      </div>
    )
  }

  return (
    <div className={s.page}>
      <button type="button" className={s.link} onClick={() => home()}>← Leave room</button>
      <h3>{game.name}</h3>

      {stage === 'lobby' ? (
        <>
          <h4>{mode === 'private' ? 'Private room · PLUM-42' : 'Matchmaking · aliases only'}</h4>
          <div className={s.players}>
            <span>You{mode === 'match' && ' (SunFig)'}</span>
            <b>vs</b>
            <span>{ready ? rival : 'Waiting…'}</span>
          </div>
          <button type="button" className={s.primary} disabled={!ready} onClick={() => setStage('play')}>Start game</button>
        </>
      ) : (
        <>
          <p role="status" className={s.status}>{result ?? `Your turn against ${rival}`}</p>
          {game.id === 'three' ? (
            <div className={s.board}>
              {board.map((v, i) => (
                <button key={i} type="button" aria-label={`Square ${i + 1} ${v ?? 'empty'}`}
                  disabled={Boolean(v || result)} onClick={() => move(i)}>{v}</button>
              ))}
            </div>
          ) : (
            <>
              <div className={s.chips}>
                {hands.map((h, i) => (
                  <button key={h} type="button" disabled={Boolean(throws)}
                    onClick={() => setThrows([i, Math.floor(Math.random() * 3)])}>{h}</button>
                ))}
              </div>
              {throws && <p>You chose {hands[throws[0]]}. {rival} chose {hands[throws[1]]}.</p>}
            </>
          )}
          {result && (
            <>
              <button type="button" className={s.primary} onClick={fresh}>Play again</button>
              {mode === 'match' && (
                <button type="button" className={s.outline} disabled={requested} onClick={() => setRequested(true)}>
                  {requested ? 'Follow request sent' : 'Send follow request (optional)'}
                </button>
              )}
            </>
          )}
          <h4>Quick chat</h4>
          <div className={s.chips}>
            {chats.map((c) => <button key={c} type="button" onClick={() => setSaid(c)}>{c}</button>)}
          </div>
          {said && <p>You: {said}</p>}
        </>
      )}

      {ready && (
        <div className={s.between}>
          <button type="button" className={s.link}
            onClick={() => setNotice(`Report about ${rival} recorded (simulated).`)}>Report {rival}</button>
          <button type="button" className={s.link}
            onClick={() => { setBlocked([...blocked, rival]); home(`${rival} is blocked.`) }}>Block</button>
        </div>
      )}
      <p role="status" className={s.note}>{notice}</p>
    </div>
  )
}
