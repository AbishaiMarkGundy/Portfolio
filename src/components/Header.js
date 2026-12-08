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

  // While the phone menu is open: the page behind can't scroll, and Escape closes it.
  useEffect(() => {
    if (!open) return undefined
    const close = (e) => e.key === 'Escape' && setOpen(false)
    document.body.classList.add('menu-open')
    document.addEventListener('keydown', close)
    return () => {
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', close)
    }
  }, [open])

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
          <div className='nav__extra'>
            <a className='btn btn--primary' href={site.resume} target='_blank' rel='noreferrer'>Resume <Icon name='download' /></a>
            <a className='btn btn--ghost' href={site.github}>GitHub <Icon name='terminal' /></a>
          </div>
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
      {open && <div className='nav__backdrop' aria-hidden='true' onClick={() => setOpen(false)} />}
    </header>
  )
}

export default Header
