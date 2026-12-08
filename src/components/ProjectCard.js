import Media from './Media'
import Icon from './Icon'

const ProjectCard = ({ project, wide }) => (
  <article className={`card project ${wide ? 'span-8' : 'span-4'}`}>
    <Media photo={project.photo} video={project.video} art={project.art} alt={project.name} className='project__media' />
    <div className='card__body'>
      <span className='stamp'>{project.category}</span>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul className='chips'>
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
      {(project.demo || project.sourceCode) && (
        <div className='project__links'>
          {project.demo && (
            <a className='text-link' href={project.demo}>
              Live demo <Icon name='arrow' size={16} />
            </a>
          )}
          {project.sourceCode && (
            <a className='text-link' href={project.sourceCode}>
              View source <Icon name='arrow' size={16} />
            </a>
          )}
        </div>
      )}
    </div>
  </article>
)

export default ProjectCard
