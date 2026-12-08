import { Fragment } from 'react'
import ProjectCard from './ProjectCard'

// Lays projects out in rows of one big card (two-thirds) and one small card (one-third),
// alternating sides: big on the left in the first row, on the right in the second, and so on.
// `extras` are more small cards, placed after the small projects. Small cards left over
// after the pairs run three to a row.
const ProjectRows = ({ projects, extras = [] }) => {
  const big = projects.filter((p) => p.size === 'big')
  const small = [...projects.filter((p) => p.size !== 'big').map((p) => <ProjectCard key={p.name} project={p} />), ...extras]
  const pairs = Math.min(big.length, small.length)
  const rows = [
    ...Array.from({ length: pairs }, (_, i) => [big[i], small[i]]),
    ...big.slice(pairs).map((b) => [b, null]),
    ...small.slice(pairs).map((sm) => [null, sm]),
  ]
  return rows.map(([b, s], i) => {
    const bigCard = b && <ProjectCard project={b} wide />
    return <Fragment key={i}>{i % 2 === 0 ? <>{bigCard}{s}</> : <>{s}{bigCard}</>}</Fragment>
  })
}

export default ProjectRows
