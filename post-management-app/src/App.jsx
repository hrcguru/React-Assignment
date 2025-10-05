import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Posts from './pages/Posts'
import PostDetails from './pages/PostDetails'

export default function App() {
  return (
    <div>
      <header>
        <nav>
          <strong>Post Management App</strong>
          <NavLink to="/" end className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
          <NavLink to="/posts" className={({isActive}) => isActive ? 'active' : undefined}>Posts</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/postdetails/:id" element={<PostDetails />} />
        </Routes>
      </main>
    </div>
  )
}
