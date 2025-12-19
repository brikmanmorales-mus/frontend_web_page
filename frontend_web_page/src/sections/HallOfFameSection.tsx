import './HallOfFameSection.css';
import CTAButton from '../components/CTAButton';

const HallOfFameSection = () => {
  const artists = [
    { image: '/images/hall-of-fame/Carlosvives.jpg' },
    { image: '/images/hall-of-fame/Ortzy.jpg' },
    { image: '/images/hall-of-fame/moska.jfif' },
    { image: '/images/hall-of-fame/marianabo.jpg' },
    { image: '/images/hall-of-fame/catoanaya.jpg' },
    { image: '/images/hall-of-fame/khomha.jpg' },
  ];

  return (
    <section className="hall">
      <div className="hall__container">

        <h2 className="hall__title">SALÓN DE LA FAMA</h2>

        {/* GRID */}
        <div className="hall__grid">
          {artists.map((artist, index) => (
            <div key={index} className="hall__card">
              <img src={artist.image} alt="Artista DNA Music" />
            </div>
          ))}
        </div>

        {/* VER MÁS */}
        <button className="hall__more">» VER MÁS</button>

        {/* CTA */}
        <div className="hall__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>

      </div>
    </section>
  );
};

export default HallOfFameSection;
