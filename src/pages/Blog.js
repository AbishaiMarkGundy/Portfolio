import { useState } from 'react'
import { postCategories, posts } from '../portfolio'
import usePageTitle from '../usePageTitle'
import PostList from '../components/PostList'
import SocialCards from '../components/SocialCards'

const Blog = () => {
  usePageTitle('Blog')
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? posts : posts.filter((post) => post.category === filter)

  return (
    <div className='wrap page'>
      <header className='page__head'>
        <span className='stamp'>Piston & Logic</span>
        <h1>Engineered Insights: <em>Thoughts on Tech, Strategy, and Life.</em></h1>
      </header>

      {posts.length > 0 ? (
        <section className='stack'>
          <div className='section__head'>
            <h2 className='upper'>Under the Hood with AMG</h2>
            <div className='filters'>
              {['All', ...postCategories.map(({ name }) => name)].map((name) => (
                <button key={name} type='button' aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
              ))}
            </div>
          </div>
          {visible.length > 0 ? <PostList posts={visible} /> : <p>Nothing filed under {filter} yet.</p>}
        </section>
      ) : (
        <section className='stack'>
          <h2 className='upper'>First posts coming soon</h2>
          <div className='grid-3'>
            {postCategories.map(({ name, text }) => (
              <div key={name} className='card pillar'>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <SocialCards />
    </div>
  )
}

export default Blog
