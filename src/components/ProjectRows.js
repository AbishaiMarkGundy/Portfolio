import { Fragment } from 'react'
import ProjectCard from './ProjectCard'

// Lays projects out in rows of one big card (two-thirds) beside one small card (one-third).
// `extras` are more small cards, placed after the small projects.
const ProjectRows = ({ projects, extras = [] }) => {
  const big = projects.filter((p) => p.size === 'big')
  const small = [...projects.filter((p) => p.size !== 'big').map((p) => <ProjectCard key={p.name} project={p} />), ...extras]
  const rows = Array.from({ length: Math.max(big.length, small.length) }, (_, i) => [big[i], small[i]])
  return rows.map(([b, s], i) => (
    <Fragment key={i}>
      {b && <ProjectCard project={b} wide />}
      {s}
    </Fragment>
  ))
}

export default ProjectRows
