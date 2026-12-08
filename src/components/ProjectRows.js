import { Fragment } from 'react'
import ProjectCard from './ProjectCard'

// Lays projects out in rows of one big card (two-thirds) and one small card (one-third),
// alternating sides: big on the left in the first row, on the right in the second, and so on.
// `extras` are more small cards, placed after the small projects.
const ProjectRows = ({ projects, extras = [] }) => {
  const big = projects.filter((p) => p.size === 'big')
  const small = [...projects.filter((p) => p.size !== 'big').map((p) => <ProjectCard key={p.name} project={p} />), ...extras]
  const rows = Array.from({ length: Math.max(big.length, small.length) }, (_, i) => [big[i], small[i]])
  return rows.map(([b, s], i) => {
    const bigCard = b && <ProjectCard project={b} wide />
    return <Fragment key={i}>{i % 2 === 0 ? <>{bigCard}{s}</> : <>{s}{bigCard}</>}</Fragment>
  })
}

export default ProjectRows
