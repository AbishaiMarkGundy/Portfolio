import { site } from '../portfolio'

const Footer = () => (
  <footer className='footer'>
    <div className='wrap footer__inner'>
      <div className='brand'>{site.name}</div>
      <div className='footer__links'>
        <a href={site.github}>GitHub</a>
        <a href={site.linkedin}>LinkedIn</a>
        <a href={site.instagram}>Instagram</a>
        <a href={site.twitch}>Twitch</a>
        <a className='amber' href={`mailto:${site.email}`}>Contact</a>
      </div>
      <div className='footer__copy'>
        © {new Date().getFullYear()} {site.name}
        <br />
        Engineered for performance.
      </div>
    </div>
  </footer>
)

export default Footer
