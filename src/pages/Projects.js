import { Fragment } from 'react'
import { projects, site, skills } from '../portfolio'
import usePageTitle from '../usePageTitle'
import Icon from '../components/Icon'
import ProjectCard from '../components/ProjectCard'

const Projects = () => {
  usePageTitle('Projects')

  // Each row is one big card (two-thirds) beside one small card (one-third).
  const big = projects.filter((p) => p.size === 'big')
  const small = [
    ...projects.filter((p) => p.size !== 'big').map((p) => <ProjectCard key={p.name} project={p} />),
    <a key='github' className='card cta span-4' href={site.github}>
      <span className='stamp'>Open Source</span>
      <h2>More on GitHub</h2>
      <p>See my public repositories.</p>
      <span className='text-link'>View profile <Icon name='external' size={16} /></span>
    </a>,
  ]
  const rows = Array.from({ length: Math.max(big.length, small.length) }, (_, i) => [big[i], small[i]])

  return (
    <div className='wrap page'>
      <header className='page__head'>
        <h1>Technical Projects & <em>Engineering Builds.</em></h1>
        <p className='lede'>Operating systems, search, and autonomous robotics, built from the ground up.</p>
      </header>

      <div className='bento'>
        {rows.map(([big, small], i) => (
          <Fragment key={i}>
            {big && <ProjectCard project={big} wide />}
            {small}
          </Fragment>
        ))}
      </div>

      <section className='skills'>
        <div>
          <h2>Technical <em>Skillset.</em></h2>
          <p>Languages, frameworks, platforms, and tools.</p>
        </div>
        <div className='grid-2'>
          {skills.map(({ group, items }) => (
            <div key={group}>
              <h3 className='eyebrow amber'>{group}</h3>
              <ul className='chips chips--large'>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Projects
