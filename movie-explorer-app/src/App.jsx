import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/MovieDetails/:id" element={<MovieDetails />} />
        </Routes>
      </main>
    </div>
  )
}
