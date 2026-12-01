import { Link } from 'react-router-dom'
import { education, experience, garage, site } from '../portfolio'
import usePageTitle from '../usePageTitle'
import Icon from '../components/Icon'
import Media from '../components/Media'

const About = () => {
  usePageTitle('About & Resume')

  return (
    <>
      <header className='wrap page__head page__head--top'>
        <span className='eyebrow amber'>The Blueprint</span>
        <h1>The Intersection of <em>Engineering</em> & <strong className='vivid'>Strategy</strong>.</h1>
        <p className='lede'>Software developer, MBA candidate, and gearhead in {site.location}.</p>
      </header>

      <section className='section section--low'>
        <div className='wrap profile'>
          <div>
            <h2 className='blue'>Professional Profile</h2>
            <p>
              I build Digital Twin software at General Motors, working with real-time data from
              over 20 million vehicles. Along the way I led a battery drain monitoring effort that
              earned a Director’s Award.
            </p>
            <p>
              Before GM I was CFO of a luxury remodeling firm and founded a portfolio optimization
              firm. I’m now finishing my MBA at UT Austin’s McCombs School of Business.
            </p>
            <div className='facts'>
              <div><small>Vehicles</small><strong>20M+</strong></div>
              <div><small>Projected savings</small><strong>$5M / year</strong></div>
              <div><small>MBA</small><strong>Class of 2027</strong></div>
            </div>
          </div>
          <aside className='card cv'>
            <img src={site.headshot} alt='Abishai Mark Gundy' width='540' height='570' />
            <h3>Curriculum Vitae</h3>
            <p>My full professional and academic record.</p>
            <a className='btn btn--primary' href={site.resume} download>
              <Icon name='download' /> Download resume (PDF)
            </a>
            <div className='cv__links'>
              <a href={site.linkedin}>LinkedIn</a>
              <a href={`mailto:${site.email}`}>Email</a>
            </div>
          </aside>
        </div>
      </section>

      <section className='section'>
        <div className='wrap'>
          <h2 className='center upper'>The Professional Journey</h2>
          <ol className='timeline'>
            {experience.map((job) => (
              <li key={job.company}>
                <span className='timeline__dot'><Icon name={job.icon} /></span>
                <div className='timeline__role'>
                  <span className='eyebrow amber'>{job.dates}</span>
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                  <ul className='chips'>{job.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                </div>
                <div className='card timeline__detail'>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className='section section--inset'>
        <div className='wrap'>
          <h2 className='upper'>Academic Pillars</h2>
          <div className='grid-2'>
            {education.map((item) => (
              <div key={item.degree} className='card degree'>
                <span className='eyebrow'>{item.degree}</span>
                <h3>{item.school}</h3>
                <p>{item.detail}</p>
                <small>{item.date}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='section'>
        <div className='wrap behind'>
          <div className='behind__art'>
            {garage.map(({ id, name, art, photo }) => (
              <Link key={id} to={`/garage#${id}`} className='reveal' aria-label={`See the ${name}`}>
                <Media art={art} hoverPhoto={photo} />
              </Link>
            ))}
          </div>
          <div>
            <span className='eyebrow amber'>Off the Clock</span>
            <h2>In the Garage</h2>
            <p>
              I took a BMW E36 from sitting on the farm I grew up on, with a warped engine head, to
              running on the road. I’ve also been making my Kawasaki Ninja 400 sportier.
            </p>
            <Link className='text-link' to='/garage'>Open the garage <Icon name='arrow' size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
