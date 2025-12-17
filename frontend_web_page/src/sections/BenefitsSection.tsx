import './BenefitsSection.css';
import CTAButton from '../components/CTAButton';

const BenefitsSection = () => {
  const benefits = [
    {
      title: 'CURSO DE INGLÉS GRATUITO',
      image: '/images/benefits/ingles.jpg'
    },
    {
      title: 'DESCUENTO EN LICENCIAS DE SOFTWARE',
      image: '/images/benefits/software.jpg'
    }
  ];

  return (
    <section className="benefits" id="benefits">
      <div className="benefits__container">
        <h2 className="benefits__title">BENEFICIOS DE ESTUDIAR EN DNA MUSIC</h2>
        <div className="benefits__grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefits__card">
              <div className="benefits__card-image">
                {/* Imagen del beneficio - se agregará aquí */}
                <div className="benefits__card-image-placeholder">
                  {/* Placeholder hasta que se agregue la imagen */}
                </div>
                <div className="benefits__card-overlay">
                  <h3 className="benefits__card-title">{benefit.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="benefits__progress">
          <div className="benefits__progress-bar"></div>
        </div>
        <div className="benefits__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

