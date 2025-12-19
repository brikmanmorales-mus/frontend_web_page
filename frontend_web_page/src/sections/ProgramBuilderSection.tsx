import "./ProgramBuilderSection.css";
import CTAButton from "../components/CTAButton";

const ProgramBuilderSection = () => {
  return (
    <section className="program-builder" id="program-builder">
      <div className="program-builder__container">
        <h2 className="program-builder__title">ARMA TU PROGRAMA</h2>

        <div className="program-builder__card">
          {/* IMAGEN */}
          <div className="program-builder__image">
            <img
              src="/images/hero/azul.jpg"
              alt="Programa musical"
              loading="lazy"
            />
          </div>

          {/* CONTENIDO */}
          <div className="program-builder__content">
            <h3 className="program-builder__subtitle">
              ENCUENTRA EL PROGRAMA PERFECTO PARA TU CARRERA MUSICAL
            </h3>

            <p className="program-builder__description">
              Diseñamos un plan personalizado que se adapta a tus objetivos y
              estilo de aprendizaje.
            </p>

            <ul className="program-builder__steps">
              <li className="program-builder__step">
                Selecciona tu área de interés
              </li>
              <li className="program-builder__step">
                Elige tu nivel de expertise
              </li>
              <li className="program-builder__step">
                Configura tu modalidad ideal
              </li>
            </ul>

            {/* CTAs */}
            <div className="program-builder__cta">
              <CTAButton text="COMENZAR SIMULACIÓN" />
              <CTAButton text="CONTACTAR ASESOR" variant="secondary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramBuilderSection;
