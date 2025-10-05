import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { theme, toggle } = useTheme()

  return (
    <header>
      <nav>
        <strong>🎬 Movie Explorer</strong>
        <NavLink to="/" end className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
        <NavLink to="/movies" className={({isActive}) => isActive ? 'active' : undefined}>Movies</NavLink>
        <div className="spacer" />
        <button className="btn" onClick={toggle}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </nav>
    </header>
  )
}
