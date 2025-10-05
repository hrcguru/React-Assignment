import { useEffect } from 'react'
import axios from 'axios'
import { usePosts } from '../context/PostContext'
import PostList from '../components/PostList'

export default function Posts() {
  const { posts, loading, error, dispatch } = usePosts()

  useEffect(() => {
    // Fetch only if not already fetched (keeps it 'once' during the app lifetime)
    if (posts.length > 0 || loading) return

    const controller = new AbortController()
    const fetchPosts = async () => {
      try {
        dispatch({ type: 'LOADING' })
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts', {
          signal: controller.signal
        })
        // Limit to first 20 as per requirement
        const first20 = Array.isArray(res.data) ? res.data.slice(0, 20) : []
        dispatch({ type: 'SUCCESS', payload: first20 })
      } catch (err) {
        if (axios.isCancel(err)) return
        dispatch({ type: 'ERROR', payload: 'Failed to fetch posts.' })
      }
    }
    fetchPosts()

    return () => controller.abort()
  }, [posts, loading, dispatch])

  if (loading) return <p>Loading posts...</p>
  if (error) return <p>{error}</p>
  if (!posts || posts.length === 0) return <p>No posts available.</p>

  return (
    <section>
      <h2>All Posts</h2>
      <PostList posts={posts} />
    </section>
  )
}
