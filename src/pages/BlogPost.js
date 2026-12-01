import { Link, useParams } from 'react-router-dom'
import { posts } from '../portfolio'
import formatDate from '../formatDate'
import usePageTitle from '../usePageTitle'
import NotFound from './NotFound'

const Article = ({ post }) => {
  usePageTitle(post.title)

  return (
    <article className='wrap page article'>
      <span className='eyebrow amber'>{post.category} / {formatDate(post.date)}{post.sample && ' / Sample'}</span>
      <h1>{post.title}</h1>
      {post.body.map((block) => (
        block.startsWith('## ') ? <h2 key={block}>{block.slice(3)}</h2> : <p key={block}>{block}</p>
      ))}
      <Link className='text-link' to='/blog'>All posts</Link>
    </article>
  )
}

const BlogPost = () => {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  return post ? <Article post={post} /> : <NotFound />
}

export default BlogPost
