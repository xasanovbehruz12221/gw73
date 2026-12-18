import GameCard from './GameCard.jsx'

const games = [
  { id: 1, name: 'Brawl Stars', emoji: '💥', players: '3–6 nafar', genre: 'Action' },
  { id: 2, name: 'Minecraft', emoji: '⛏️', players: '1–10 nafar', genre: 'Sandbox' },
  { id: 3, name: 'Among Us', emoji: '🚀', players: '4–15 nafar', genre: 'Party' },
  { id: 4, name: 'PUBG Mobile', emoji: '🎯', players: '1–100 nafar', genre: 'Shooter' },
  { id: 5, name: 'FIFA', emoji: '⚽', players: '1–4 nafar', genre: 'Sport' },
  { id: 6, name: 'Subway Surfers', emoji: '🏃', players: '1 nafar', genre: 'Arcade' },
  { id: 7, name: 'Clash Royale', emoji: '👑', players: '2 nafar', genre: 'Strategy' },
]

function App() {
  return (
    <main className="App">
      <h1 className="title">Sevimli o'yinlarim</h1>
      <div className="games-grid">
        {games.map(g => <GameCard key={g.id} {...g} />)}
      </div>
    </main>
  )
}

export default App
