import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about">
      <div className="about__container">
        <div className="about__content">
          <div className="about__circle-wrapper">
            <img
              src="/images/branding/circulo-dna.png"
              alt="DNA Music Logo"
              className="about__circle-image"
            />
          </div>
        </div>
        <button className="about__scroll-button">
          <span>Desliza</span>
          <span className="about__scroll-arrow">›</span>
        </button>
      </div>
    </section>
  );
};

export default AboutSection;
