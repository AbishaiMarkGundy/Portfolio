import Art from './Art'

// Shows `photo` when set, otherwise the illustration. `hoverPhoto` fades in over
// the illustration when the nearest `.reveal` ancestor is hovered or focused.
const Media = ({ photo, hoverPhoto, art, alt = '', className = '' }) => (
  <div className={`media ${className}`}>
    {photo ? <img src={photo} alt={alt} /> : <Art name={art} />}
    {hoverPhoto && <img className='media__hover' src={hoverPhoto} alt='' />}
  </div>
)

export default Media
