import { projects, site, skills } from '../portfolio'
import usePageTitle from '../usePageTitle'
import Icon from '../components/Icon'
import ProjectRows from '../components/ProjectRows'

const Projects = () => {
  usePageTitle('Projects')

  return (
    <div className='wrap page'>
      <header className='page__head'>
        <h1>Technical Projects & <em>Engineering Builds.</em></h1>
        <p className='lede'>Products, developer tools, games, and the systems work behind them, built from the ground up.</p>
      </header>

      <div className='bento'>
        <ProjectRows
          projects={projects}
          extras={[
            <a key='github' className='card cta span-4' href={site.github}>
              <span className='stamp'>Open Source</span>
              <h2>More on GitHub</h2>
              <p>See my public repositories.</p>
              <span className='text-link'>View profile <Icon name='external' size={16} /></span>
            </a>,
          ]}
        />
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
