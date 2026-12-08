import { Link } from 'react-router-dom'
import { garage, heroPanels, pillars, posts, projects, site } from '../portfolio'
import usePageTitle from '../usePageTitle'
import Media from '../components/Media'
import Icon from '../components/Icon'
import ProjectRows from '../components/ProjectRows'
import PostList from '../components/PostList'
import SocialCards from '../components/SocialCards'

const Home = () => {
  usePageTitle()
  const e36 = garage.find(({ id }) => id === 'e36')

  return (
    <>
      {/* The intro comes first for screen readers and phones; on wider screens CSS moves the hero above it. */}
      <div className='home-top'>
        <section className='section section--inset home-intro'>
          <div className='wrap'>
            <div className='intro'>
              <div>
                <span className='eyebrow blue'>{site.name}</span>
                <h1>Building for Scale, <em>Designing for Performance.</em></h1>
                <p className='lede'>
                  I’m a software developer at General Motors, finishing my MBA at UT Austin.
                  This site covers my work and what I’m into outside of it, including motorcycles
                  and a BMW E36.
                </p>
                <div className='actions'>
                  <a className='btn btn--primary' href={site.resume} target='_blank' rel='noreferrer'>Resume <Icon name='download' /></a>
                  <a className='btn btn--ghost' href={site.github}>GitHub <Icon name='terminal' /></a>
                  <Link className='btn btn--amber' to='/projects'>Projects <Icon name='arrow' /></Link>
                </div>
              </div>
              <img className='portrait' src={site.headshot} alt='Abishai Mark Gundy' width='540' height='570' />
            </div>
          </div>
        </section>

        <section className='hero' aria-label='What I do'>
          {heroPanels.map((panel) => (
            <Link key={panel.to} to={panel.to} className={`panel panel--${panel.accent} ${panel.hoverPhoto ? 'reveal' : ''}`}>
              <Media hoverPhoto={panel.hoverPhoto} art={panel.art} className='panel__media' />
              <div className='panel__text'>
                <span className='eyebrow'>{panel.eyebrow}</span>
                <h2>{panel.title[0]}<br />{panel.title[1]}</h2>
                <p>{panel.text}</p>
              </div>
            </Link>
          ))}
        </section>

        <section className='section section--inset home-pillars'>
          <div className='wrap'>
            <div className='grid-3'>
              {pillars.map((pillar) => (
                <div key={pillar.title} className='card pillar'>
                  <Icon name={pillar.icon} size={36} />
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className='section'>
        <div className='wrap'>
          <div className='section__head'>
            <div>
              <span className='eyebrow amber'>The Workshop</span>
              <h2>Featured Builds</h2>
            </div>
            <Link className='text-link' to='/projects'>View all projects <Icon name='arrow' size={16} /></Link>
          </div>
          <div className='bento'>
            <ProjectRows
              projects={projects.filter((p) => p.featured)}
              extras={[
                <article className='card project reveal span-4' key='e36'>
                  <Link to='/garage#e36' aria-label='See the E36'>
                    <Media hoverPhoto={e36.photo} art={e36.art} className='project__media' />
                  </Link>
                  <div className='card__body'>
                    <div>
                      <span className='stamp'>Garage</span>
                      <h3 className='amber'>The E36 Restoration</h3>
                      <p>{e36.text}</p>
                    </div>
                    <Link className='btn btn--outline' to='/garage#e36'>Open the garage</Link>
                  </div>
                </article>,
              ]}
            />
          </div>
        </div>
      </section>

      <section className='section section--low'>
        <div className='wrap'>
          {posts.length > 0 && (
            <div className='stack'>
              <span className='eyebrow blue'>Perspective</span>
              <h2>Under the Hood with AMG</h2>
              <PostList posts={posts.slice(0, 3)} />
            </div>
          )}
          <span className='eyebrow amber'>Off the clock</span>
          <h2>Follow the Ride</h2>
          <SocialCards />
        </div>
      </section>
    </>
  )
}

export default Home
