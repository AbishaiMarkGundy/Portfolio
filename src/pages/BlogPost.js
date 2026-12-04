import { Link, useParams } from 'react-router-dom'
import { posts } from '../portfolio'
import formatDate from '../formatDate'
import usePageTitle from '../usePageTitle'
import NotFound from './NotFound'

const Quote = ({ quote, cite, url }) => (
  <figure>
    <blockquote>{quote}</blockquote>
    <figcaption><a href={url}>{cite}</a></figcaption>
  </figure>
)

const Picture = ({ image, alt, caption }) => (
  <figure className='picture'>
    <img src={image} alt={alt} />
    <figcaption>{caption}</figcaption>
  </figure>
)

const formatText = (text) =>
  text.split(/(\[[^\]]+\]\((?:https:|\/)[^)]+\)|\*\*[^*]+\*\*)/).map((part) => {
    if (part.startsWith('**')) return <strong key={part}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\(((?:https:|\/)[^)]+)\)$/)
    if (!link) return part
    const [, label, url] = link
    return url.startsWith('/') ? <Link key={part} to={url}>{label}</Link> : <a key={part} href={url}>{label}</a>
  })

const Block = ({ text }) => {
  if (text.startsWith('## ')) return <h2>{text.slice(3)}</h2>
  return <p>{formatText(text)}</p>
}

const Article = ({ post }) => {
  usePageTitle(post.title)

  return (
    <article className='wrap page article'>
      <span className='eyebrow amber'>{post.category} / {formatDate(post.date)}{post.sample && ' / Sample'}</span>
      <h1>{post.title}</h1>
      {post.body.map((block) => (
        block.quote ? <Quote key={block.quote} {...block} />
          : block.image ? <Picture key={block.image} {...block} />
          : <Block key={block} text={block} />
      ))}
      {post.sources && (
        <>
          <h2>Sources</h2>
          <ul className='sources'>
            {post.sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
          </ul>
        </>
      )}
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
