import './FAQSection.css';
import CTAButton from '../components/CTAButton';

const FAQSection = () => {
  const faqs = [
    'LOREM IPSUM BLART HUMEB SREGT',
    'LOREM IPSUM BLART HUMEB SREGT',
    'LOREM IPSUM BLART HUMEB SREGT',
    'LOREM IPSUM BLART HUMEB SREGT',
  ];

  return (
    <section className="faq" id="faq">
      <div className="faq__container">

        {/* HERO CTA */}
        <div className="faq__hero">
          <h2>
            TU CARRERA MUSICAL <br /> COMIENZA AQUÍ
          </h2>

          <div className="faq__hero-cta">
            <CTAButton />
            <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
          </div>
        </div>

        {/* FAQ */}
        <h3 className="faq__title">PREGUNTAS FRECUENTES</h3>

        <div className="faq__list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq__item">
              <span>{faq}</span>
              <span className="faq__icon">+</span>
            </div>
          ))}
        </div>

        {/* LOGO FINAL */}
        <div className="faq__logo">
          <img src="/images/branding/LogoBlanco.jpg" alt="DNA Music" />
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
