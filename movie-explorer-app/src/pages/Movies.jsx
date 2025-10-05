import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import MovieList from '../components/MovieList'

export default function Movies() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchMovies = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await axios.get('https://api.tvmaze.com/shows', { signal: controller.signal })
        setMovies(Array.isArray(res.data) ? res.data : [])
      } catch (err) {
        if (!axios.isCancel(err)) setError('Failed to fetch movies')
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
    return () => controller.abort()
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return movies
    return movies.filter(m => m?.name?.toLowerCase().includes(q))
  }, [movies, query])

  return (
    <section>
      <h2>Browse Movies</h2>
      <div className="searchbar">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by title..."
          aria-label="Search movies by title"
        />
      </div>

      {loading && <p>Loading movies...</p>}
      {!loading && error && <p>{error}</p>}
      {!loading && !error && filtered.length === 0 && <p>No movies found.</p>}
      {!loading && !error && filtered.length > 0 && <MovieList movies={filtered} />}
    </section>
  )
}
