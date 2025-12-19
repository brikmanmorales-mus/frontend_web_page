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
              'url(/images/hero/principal.png)',
          }}
        />
      </div>

      {/* Contenido */}
      <div className="hero__container">
        <div className="hero__content hero__content--transparent">

          {/* Scroll */}
          <button
            className="hero__scroll-button hero__scroll-button--design"
            onClick={handleScrollDown}
            aria-label="Desliza para explorar"
          >
            <span>Desliza para explorar</span>
            <span className="hero__scroll-arrow">»</span>
          </button>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
