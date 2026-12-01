import { projects, site, skills } from '../portfolio'
import usePageTitle from '../usePageTitle'
import Icon from '../components/Icon'
import ProjectCard from '../components/ProjectCard'

const Projects = () => {
  usePageTitle('Projects')

  return (
    <div className='wrap page'>
      <header className='page__head'>
        <h1>Technical Projects & <em>Engineering Builds.</em></h1>
        <p className='lede'>Operating systems, search, and autonomous robotics, built from the ground up.</p>
      </header>

      <div className='bento'>
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} wide={i % 4 === 0 || i % 4 === 3} />
        ))}
        <a className='card cta span-8' href={site.github}>
          <span className='stamp'>Open Source</span>
          <h2>More on GitHub</h2>
          <p>Code, experiments, and works in progress.</p>
          <span className='text-link'>View profile <Icon name='external' size={16} /></span>
        </a>
      </div>

      <section className='skills'>
        <div>
          <h2>Technical <em>Skillset.</em></h2>
          <p>Languages, frameworks, and platforms from school, startups, and production at GM.</p>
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
