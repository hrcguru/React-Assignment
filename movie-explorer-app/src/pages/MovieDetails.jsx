import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const fetchMovie = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await axios.get(`https://api.tvmaze.com/shows/${id}`, { signal: controller.signal })
        setMovie(res.data)
      } catch (err) {
        if (!axios.isCancel(err)) setError('Failed to fetch movie details')
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
    return () => controller.abort()
  }, [id])

  if (loading) return <p>Loading movies...</p>
  if (error) return <p>{error}</p>
  if (!movie) return <p>Movie not found.</p>

  return (
    <article className="card">
      <h2 className="title">{movie.name}</h2>
      {movie.image?.original && (
        <img className="img" src={movie.image.original} alt={movie.name} />
      )}
      <p><strong>Language:</strong> {movie.language || '—'}</p>
      <p><strong>Rating:</strong> {movie.rating?.average ?? '—'}</p>
      <p><strong>Genres:</strong> {Array.isArray(movie.genres) && movie.genres.length ? movie.genres.join(', ') : '—'}</p>
      <div dangerouslySetInnerHTML={{ __html: movie.summary || '' }} />
      <div style={{ marginTop: 16 }}>
        <Link to="/movies" className="btn">Back to Movies</Link>
      </div>
    </article>
  )
}
