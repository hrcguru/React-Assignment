import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { usePosts } from '../context/PostContext'

export default function PostDetails() {
  const { id } = useParams()
  const { posts } = usePosts()

  const post = useMemo(() => posts.find(p => String(p.id) === String(id)), [posts, id])

  if (!post) {
    return (
      <section className="card">
        <h2>Post not found</h2>
        <p className="muted">We couldn't find that post in the loaded list.</p>
        <Link to="/posts" className="btn">Back to Posts</Link>
      </section>
    )
  }

  return (
    <article className="card">
      <h2 className="title">{post.title}</h2>
      <p>{post.body}</p>
      <div style={{ marginTop: 16 }}>
        <Link to="/posts" className="btn">Back to Posts</Link>
      </div>
    </article>
  )
}
