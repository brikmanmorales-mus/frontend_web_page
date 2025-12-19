import './LocationsSection.css';
import CTAButton from '../components/CTAButton';

const LocationsSection = () => {
  const locations = [
    { name: 'BOGOTÁ', image: '/images/cities/Bogotá.jpg' },
    { name: 'CALI', image: '/images/cities/Cali.webp' },
    { name: 'MEDELLÍN', image: '/images/cities/Medellín.jpg' },
    { name: 'BARRANQUILLA', image: '/images/cities/Barranquilla.jpg' },
    { name: 'PEREIRA', image: '/images/cities/Pereira.jpg' },
    { name: 'VIRTUALES', image: '/images/cities/virtuales.jpg' }
  ];

  return (
    <section className="locations" id="locations">
      <div className="locations__container">
        <h2 className="locations__title">NUESTRAS SEDES</h2>

        <div className="locations__grid">
          {locations.map((location, index) => (
            <div key={index} className="locations__card">
              <div className="locations__card-image">
                <img
                  src={location.image}
                  alt={`Sede ${location.name}`}
                  loading="lazy"
                />
              </div>

              <div className="locations__card-content">
                <h3 className="locations__card-title">
                  {location.name}
                </h3>
                <div className="locations__card-line"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="locations__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
