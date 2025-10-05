import { useTheme } from '../context/ThemeContext'

export default function Home() {
  const { theme } = useTheme()

  return (
    <section className="card">
      <h1>Welcome to Movie Explorer 🍿</h1>
      <p className="muted">Current theme: <strong>{theme}</strong>. Use the toggle in the navbar to switch themes.</p>
    </section>
  )
}
