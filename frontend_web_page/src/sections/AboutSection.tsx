import './AboutSection.css';
import CTAButton from '../components/CTAButton';

const AboutSection = () => {
  return (
    <section className="about" id="about">
      <div className="about__container">
        <h2 className="about__title">¿QUÉ ES DNA MUSIC?</h2>
        <div className="about__content">
          <div className="about__video-circle">
            {/* Círculo con diseño tipo vinilo/disco */}
            <div className="about__circle-outer">
              <div className="about__circle-middle">
                <div className="about__circle-inner">
                  {/* Icono WW en el centro - se puede reemplazar con imagen */}
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                    <path d="M3 12h4M17 12h4M7 8h10M7 16h10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
            </div>
            <button className="about__video-button">
              Ver video
            </button>
          </div>
        </div>
        <div className="about__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

