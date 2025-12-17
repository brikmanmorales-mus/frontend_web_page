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
      {/* Fondo real, sin overlays */}
      <div className="hero__background">
        <div
          className="hero__background-image"
          style={{
            backgroundImage:
              'url(/images/hero/pexels-daniel-duarte-270529097-14512679.jpg)',
          }}
        />
      </div>

      {/* Contenido */}
      <div className="hero__container">
        <div className="hero__content hero__content--transparent">

          {/* Barcode / Logo placeholder */}
          <div className="hero__barcode" />

          {/* Título */}
          <h1 className="hero__title hero__title--design">
            NACÍ PARA ESTO
          </h1>

          {/* Scroll */}
          <button
            className="hero__scroll-button hero__scroll-button--design"
            onClick={handleScrollDown}
            aria-label="Desliza para explorar"
          >
            <span>Desliza para explorar</span>
            <span className="hero__scroll-arrow">↓</span>
          </button>

        </div>
      </div>

      {/* Footer CTA móvil */}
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
