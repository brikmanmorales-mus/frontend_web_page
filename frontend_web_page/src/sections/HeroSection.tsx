import './HeroSection.css';

const HeroSection = () => {
  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="hero">
      {/* Fondo del hero */}
      <div className="hero__background">
        <div
          className="hero__background-image"
          style={{
            backgroundImage:
              'url(/images/hero/pexels-daniel-duarte-270529097-14512679.jpg)',
          }}
        />
      </div>

      {/* Código de barras decorativo */}
      <div className="hero__barcode" />

      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">NACÍ PARA ESTO</h1>
          <button
            className="hero__scroll-button"
            onClick={handleScrollDown}
            aria-label="Desliza para explorar"
          >
            Desliza para explorar
            <span className="hero__scroll-arrow">↓</span>
          </button>
        </div>
      </div>

      {/* Footer CTA fijo en móvil */}
      <div className="hero__footer-cta">
        <button className="hero__footer-btn hero__footer-btn--primary">
          ASESORÍA PERSONALIZADA
        </button>
        <button className="hero__footer-btn hero__footer-btn--secondary">
          ESCOGE TU PROGRAMA
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
