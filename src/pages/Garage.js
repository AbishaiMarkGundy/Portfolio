import { garage } from '../portfolio'
import usePageTitle from '../usePageTitle'
import Media from '../components/Media'
import SocialCards from '../components/SocialCards'

const Garage = () => {
  usePageTitle('Garage')

  return (
    <div className='wrap page'>
      <header className='page__head'>
        <span className='eyebrow amber'>The Garage</span>
        <h1>Four Wheels, <em>Two Wheels.</em></h1>
        <p className='lede'>The machines that keep me busy away from the keyboard.</p>
      </header>

      {garage.map((vehicle) => (
        <section key={vehicle.id} id={vehicle.id} className={`card vehicle vehicle--${vehicle.accent}`}>
          <Media photo={vehicle.photo} art={vehicle.art} alt={vehicle.name} className='vehicle__media' />
          <div className='card__body'>
            <span className='eyebrow'>{vehicle.eyebrow}</span>
            <h2>{vehicle.name}</h2>
            <p>{vehicle.text}</p>
            <dl className='specs'>
              {vehicle.specs.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      ))}

      <SocialCards />
    </div>
  )
}

export default Garage
