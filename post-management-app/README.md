# Post Management App (React + Vite)

A simple Post Management App demonstrating React Router, Context API for global post data, axios fetching with `useEffect`, and clean component composition.

## Features
- **Routing**: `/` (Home), `/posts`, `/postdetails/:id`
- **Context API**: Stores `posts`, `loading`, `error` globally
- **Fetching**: `Posts` page fetches from `https://jsonplaceholder.typicode.com/posts` (first 20)
- **Components**: `PostList` → `PostCard`
- **Conditional UI**: Loading, error, and empty states

## Quick Start
```bash
npm i
npm run dev
```

Open the printed localhost URL.

## Notes
- The Posts page fetches **once** and stores results in Context. Navigating away and back won't refetch.
- `PostDetails` reads the selected post from Context. If you deep-link directly before visiting Posts, it will show "Post not found" because the data hasn't been fetched yet — this matches the spec that details should read from Context.
- If you prefer auto-fetch for deep links, you could enhance the context with a function to fetch a single post by id.
