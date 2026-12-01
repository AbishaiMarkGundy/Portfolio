import { site } from '../portfolio'
import Icon from './Icon'

const SocialCards = () => (
  <div className='grid-2'>
    <a className='card social' href={site.twitch}>
      <span className='social__icon social__icon--twitch'><Icon name='live' /></span>
      <span><strong>Twitch {site.handle}</strong><small>Live streams</small></span>
      <Icon name='external' />
    </a>
    <a className='card social' href={site.instagram}>
      <span className='social__icon social__icon--instagram'><Icon name='camera' /></span>
      <span><strong>Instagram {site.handle}</strong><small>Photos and updates</small></span>
      <Icon name='external' />
    </a>
  </div>
)

export default SocialCards
