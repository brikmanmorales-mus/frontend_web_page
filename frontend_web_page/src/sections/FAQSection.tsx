import './FAQSection.css';
import CTAButton from '../components/CTAButton';

const FAQSection = () => {
  const faqs = [
    'LOREM IPSUM BLART HUMEB SREGT',
    'LOREM IPSUM BLART HUMEB SREGT',
    'LOREM IPSUM BLART HUMEB SREGT',
    'LOREM IPSUM BLART HUMEB SREGT'
  ];

  return (
    <section className="faq" id="faq">
      <div className="faq__container">
        <h2 className="faq__title">PREGUNTAS FRECUENTES</h2>
        <div className="faq__list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq__item">
              <button className="faq__question">
                <span className="faq__question-text">{faq}</span>
                <span className="faq__icon">&lt;</span>
              </button>
            </div>
          ))}
        </div>
        <div className="faq__cta">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

