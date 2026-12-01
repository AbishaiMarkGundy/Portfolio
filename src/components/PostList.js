import { Link } from 'react-router-dom'
import formatDate from '../formatDate'

const PostList = ({ posts }) => (
  <div className='grid-3'>
    {posts.map((post) => (
      <Link key={post.slug} to={`/blog/${post.slug}`} className='post-link'>
        <time dateTime={post.date}>{formatDate(post.date)} / {post.category}{post.sample && ' / Sample'}</time>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
      </Link>
    ))}
  </div>
)

export default PostList
