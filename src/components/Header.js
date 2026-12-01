import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../portfolio'
import Icon from './Icon'

const links = [
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/about', 'About/Resume'],
  ['/garage', 'Garage'],
  ['/blog', 'Blog'],
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className='nav'>
      <div className='wrap nav__inner'>
        <Link to='/' className='brand'>{site.name}</Link>
        <nav id='nav-links' aria-label='Main' className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <a className='btn btn--primary btn--small nav__github' href={site.github}>GitHub</a>
        <button
          type='button'
          className='nav__toggle'
          aria-label='Menu'
          aria-expanded={open}
          aria-controls='nav-links'
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

export default Header
