import PostCard from './PostCard'

export default function PostList({ posts }) {
  return (
    <div className="grid">
      {posts.map(p => <PostCard key={p.id} post={p} />)}
    </div>
  )
}
