import './AboutSection.css';

const AboutCertificationsSection = () => {
  return (
    <section className="about section-divider">
      <div className="about__container">
        <h2 className="about__title">¿QUÉ HAY DETRÁS DE DNA MUSIC?</h2>

        <div className="about__content">
          <div className="about__circle-wrapper about__circle-wrapper--purple">
            <img
              src="/images/branding/circulo-dna3.png"
              alt="DNA Music"
              className="about__circle-image"
            />
          </div>
        </div>

        <div className="about__metric">
  <span className="about__number">+6K</span>
  <p className="about__label">
    Certificaciones y acreditaciones<br />
    con perfil internacional
  </p>
</div>

      </div>
    </section>
  );
};

export default AboutCertificationsSection;
