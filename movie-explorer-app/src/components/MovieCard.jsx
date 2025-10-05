import { useNavigate } from 'react-router-dom'

export default function MovieCard({ movie }) {
  const navigate = useNavigate()

  const rating = movie?.rating?.average ?? '—'
  const img = movie?.image?.medium

  return (
    <div className="card" role="button" onClick={() => navigate(`/MovieDetails/${movie.id}`)}>
      {img && <img className="img" src={img} alt={movie.name} />}
      <h3 className="title">{movie.name}</h3>
      <p className="muted">Language: {movie.language || '—'}</p>
      <p className="muted">Rating: {rating}</p>
      <div style={{ marginTop: 12 }}>
        <span className="btn" onClick={(e) => { e.stopPropagation(); navigate(`/MovieDetails/${movie.id}`) }}>
          View Details →
        </span>
      </div>
    </div>
  )
}
