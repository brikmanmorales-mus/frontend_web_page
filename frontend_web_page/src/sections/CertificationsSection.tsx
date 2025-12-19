import "./CertificationsSection.css";
import CTAButton from "../components/CTAButton";

const CertificationsSection = () => {
  return (
    <section className="certifications" id="certifications">
      <div className="certifications__container">
        <h2 className="certifications__title">NUESTRAS CERTIFICACIONES</h2>
        <div className="certifications__content">
          <div className="certifications__badge">
            <div className="certifications__badge-icon">
              {/* Icono de badge con checkmark - se puede reemplazar con imagen */}
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle
                  cx="40"
                  cy="40"
                  r="35"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  d="M25 40L35 50L55 30"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="certifications__badge-logo">
              <img
                src="/images/certifications/Ableton-Logo1.png"
                alt="Ableton Certified Learning Center"
                className="certifications__badge-logo-image"
              />
            </div>

            <h3 className="certifications__badge-title">ABLETON</h3>
            <div className="certifications__badge-divider"></div>
            <p className="certifications__badge-subtitle">
              CERTIFIED LEARNING CENTER
            </p>
            <p className="certifications__badge-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
        <div className="certifications__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
