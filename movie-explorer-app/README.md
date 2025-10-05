# Movie Explorer App (React + Vite)

A simple app to browse TV shows from the TVMaze API, with theme toggling via Context API and navigation via React Router.

## Requirements covered
- **Routing**: `/` (Home, with theme toggle), `/movies` (list), `/MovieDetails/:id` (details)
- **Fetching**: `Movies` page fetches from `https://api.tvmaze.com/shows` using axios + useEffect; local `useState` for movies
- **Conditional rendering**: loading, error, empty states
- **Components**: `MovieList` → `MovieCard` with prop drilling
- **Theme Context**: light/dark with persistent toggle; applied globally
- **Search**: filter by movie title with "No movies found." fallback

## Quick Start
```bash
npm i
npm run dev
```

Open the printed localhost URL.
