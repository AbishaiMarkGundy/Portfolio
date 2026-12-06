import Art from './Art'

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Shows `video` (muted, looping, with `photo` as its poster) when set, else `photo`,
// otherwise the illustration. With reduced motion the video waits for the play button.
// `hoverPhoto` fades in over the illustration when the nearest `.reveal` ancestor is hovered or focused.
const Media = ({ photo, hoverPhoto, video, art, alt = '', className = '' }) => {
  const still = video && reducedMotion()
  return (
    <div className={`media ${className}`}>
      {video ? (
        <video src={video} poster={photo || undefined} aria-label={alt} muted loop playsInline autoPlay={!still} controls={still} preload={still ? 'none' : 'auto'} />
      ) : photo ? (
        <img src={photo} alt={alt} />
      ) : (
        <Art name={art} />
      )}
      {hoverPhoto && <img className='media__hover' src={hoverPhoto} alt='' />}
    </div>
  )
}

export default Media
