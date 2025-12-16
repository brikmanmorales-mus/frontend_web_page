import './LocationsSection.css';
import CTAButton from '../components/CTAButton';

const LocationsSection = () => {
  const locations = [
    { name: 'BOGOTÁ', image: '/images/locations/bogota.jpg' },
    { name: 'CALI', image: '/images/locations/cali.jpg' },
    { name: 'MEDELLÍN', image: '/images/locations/medellin.jpg' },
    { name: 'BARRANQUILLA', image: '/images/locations/barranquilla.jpg' },
    { name: 'PEREIRA', image: '/images/locations/pereira.jpg' },
    { name: 'VIRTUALES', image: '/images/locations/virtuales.jpg' }
  ];

  return (
    <section className="locations" id="locations">
      <div className="locations__container">
        <h2 className="locations__title">NUESTRAS SEDES</h2>
        <div className="locations__grid">
          {locations.map((location, index) => (
            <div key={index} className="locations__card">
              <div className="locations__card-image">
                {/* Imagen de la ciudad - se agregará aquí */}
                <div className="locations__card-image-placeholder">
                  {/* Placeholder hasta que se agregue la imagen */}
                </div>
              </div>
              <div className="locations__card-content">
                <h3 className="locations__card-title">{location.name}</h3>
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

