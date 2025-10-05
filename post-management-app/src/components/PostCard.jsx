import { useNavigate } from 'react-router-dom'

function truncate(text, len = 80) {
  if (!text) return ''
  return text.length > len ? text.slice(0, len) + '…' : text
}

export default function PostCard({ post }) {
  const navigate = useNavigate()

  return (
    <div className="card" role="button" onClick={() => navigate(`/postdetails/${post.id}`)}>
      <h3 className="title">Title: {post.title}</h3>
      <p className="muted">Body: {truncate(post.body, 100)}</p>
      <div style={{ marginTop: 12 }}>
        <span className="btn" onClick={(e) => { e.stopPropagation(); navigate(`/postdetails/${post.id}`) }}>
          Read More →
        </span>
      </div>
    </div>
  )
}
