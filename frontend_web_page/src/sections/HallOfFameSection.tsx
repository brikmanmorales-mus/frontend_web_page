import './HallOfFameSection.css';
import CTAButton from '../components/CTAButton';

const HallOfFameSection = () => {
  const artists = [
    { name: 'KHOMHA', image: '/images/hall-of-fame/khomha.jpg' },
    { name: 'ORTZI', image: '/images/hall-of-fame/ortzi.jpg' },
    { name: 'MOSKA', image: '/images/hall-of-fame/moska.jpg' },
    { name: 'MBO', image: '/images/hall-of-fame/mbo.jpg' }
  ];

  return (
    <section className="hall-of-fame" id="hall-of-fame">
      <div className="hall-of-fame__container">
        <h2 className="hall-of-fame__title">SALÓN DE LA FAMA</h2>
        <div className="hall-of-fame__list">
          {artists.map((artist, index) => (
            <div key={index} className="hall-of-fame__item">
              <h3 className="hall-of-fame__artist-name">{artist.name}</h3>
              <div className="hall-of-fame__artist-image">
                {/* Imagen del artista - se agregará aquí */}
                <div className="hall-of-fame__artist-image-placeholder">
                  {/* Placeholder hasta que se agregue la imagen */}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hall-of-fame__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default HallOfFameSection;

