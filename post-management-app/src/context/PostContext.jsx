import { createContext, useContext, useMemo, useReducer } from 'react'

const PostContext = createContext(null)

const initialState = {
  posts: [],
  loading: false,
  error: null
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: null }
    case 'SUCCESS':
      return { posts: action.payload, loading: false, error: null }
    case 'ERROR':
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export function PostProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const value = useMemo(() => ({
    posts: state.posts,
    loading: state.loading,
    error: state.error,
    dispatch
  }), [state])

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>
}

export function usePosts() {
  const ctx = useContext(PostContext)
  if (!ctx) throw new Error('usePosts must be used within PostProvider')
  return ctx
}
