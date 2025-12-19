import "./AlumniSection.css";
import CTAButton from "../components/CTAButton";

const AlumniSection = () => {
  return (
    <section className="alumni" id="alumni">
      <div className="alumni__container">
        <h2 className="alumni__title">HISTORIAS DE NUESTROS EGRESADOS</h2>
        <div className="alumni__video-container">
          <div className="alumni__video">
            {/* Imagen/video del artista - se agregará aquí */}
            <img
              src="/images/hero/video.jpg"
              alt="Historia de egresado DNA Music"
              className="alumni__video-image"
              loading="lazy"
            />

            <button className="alumni__play-button">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle
                  cx="30"
                  cy="30"
                  r="30"
                  fill="rgba(255, 255, 255, 0.9)"
                />
                <path d="M25 20L25 40L40 30L25 20Z" fill="#000" />
              </svg>
            </button>
          </div>
        </div>
        <div className="alumni__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default AlumniSection;
