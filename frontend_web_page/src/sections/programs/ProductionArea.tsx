import './ProductionArea.css';

const ProductionArea = () => {
  return (
    <section className="production-area">
      {/* Fondo con imagen */}
      <div className="production-area__background">
        <div
          className="production-area__background-image"
          style={{
            backgroundImage:
              'url(/images/hero/pexels-cottonbro-7090877.jpg)',
          }}
        />
      </div>

      <div className="production-area__container">
        <h2 className="production-area__title">NUESTROS PROGRAMAS</h2>
        <h3 className="production-area__subtitle">ÁREA DE PRODUCCIÓN</h3>

        <div className="production-area__programs-card">
          <button className="production-area__program">
            PRODUCCIÓN MUSICAL AVANZADA
          </button>
          <button className="production-area__program">MASTER EN SONIDO</button>
          <button className="production-area__program">DJ PRODUCTOR</button>
        </div>
      </div>
    </section>
  );
};

export default ProductionArea;
