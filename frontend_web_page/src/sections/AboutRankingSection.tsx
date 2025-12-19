import "./AboutStudentsSection.css";

const AboutRankingSection = () => {
  return (
    <section className="about-variant section-divider" id="about-variant">
      <div className="about-variant__container">
        <h2 className="about-variant__title">¿QUÉ HAY DETRÁS DE DNA MUSIC?</h2>

        <div className="about-variant__circle">
          <img
            src="/images/branding/circulo-dna3.png"
            alt="Identidad sonora DNA Music"
          />
        </div>

        <div className="about__metric">
          <span className="about__number">+15K</span>
          <p className="about__label">Estudiantes egresados</p>
        </div>
      </div>
    </section>
  );
};

export default AboutRankingSection;
