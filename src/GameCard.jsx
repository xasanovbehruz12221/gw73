import { useEffect, useState } from 'react'

export default function GameCard({ name, players, emoji, genre }) {
  const [likes, setLikes] = useState(0)
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  return (
    <article className={`game-card${favorite ? ' is-favorite' : ''}`}>
      <div className="game-card__emoji" aria-hidden="true">
        {emoji}
      </div>
      <h2 className="game-card__name">{name}</h2>
      <p className="game-card__genre">Janr: {genre}</p>
      <p className="game-card__players">O'yinchilar: {players}</p>
      <div className="game-card__buttons">
        <button className="like-btn" type="button" onClick={() => setLikes(likes + 1)}>
          👍 {likes}
        </button>
        <button
          type="button"
          className="fav-btn"
          aria-pressed={favorite}
          onClick={() => setFavorite(!favorite)}
        >
          ⭐ Sevimli
        </button>
      </div>
    </article>
  )
}
