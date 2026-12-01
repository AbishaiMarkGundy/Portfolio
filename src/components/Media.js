import Art from './Art'

// Shows a real photo when one is set, otherwise the vector illustration.
const Media = ({ photo, art, alt = '', className = '' }) => (
  <div className={`media ${className}`}>
    {photo ? <img src={photo} alt={alt} loading='lazy' /> : <Art name={art} />}
  </div>
)

export default Media
