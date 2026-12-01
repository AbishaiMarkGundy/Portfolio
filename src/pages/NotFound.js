import { Link } from 'react-router-dom'
import usePageTitle from '../usePageTitle'

const NotFound = () => {
  usePageTitle('Not found')

  return (
    <div className='wrap page'>
      <header className='page__head'>
        <span className='eyebrow amber'>404</span>
        <h1>Missed a shift.</h1>
        <p className='lede'>That page doesn’t exist.</p>
        <Link className='text-link' to='/'>Back home</Link>
      </header>
    </div>
  )
}

export default NotFound
