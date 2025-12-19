import './ProductionArea.css';

const ProductionArea = () => {
  return (
    <section className="music-area">
      <div className="music-area__background">
        <div
          className="music-area__background-image"
          style={{ backgroundImage: 'url(/images/hero/cantante.jpg)' }}
        />
      </div>

      <div className="music-area__container">
        <div className="music-area__content">
          <h2 className="music-area__title">NUESTROS PROGRAMAS</h2>
          
          <div className="music-area__main-block">
            <h3 className="music-area__subtitle">ÁREA DE PRODUCCIÓN</h3>
            
            <div className="music-area__tree-container">
              {/* Línea vertical que nace del subtítulo */}
              <div className="music-area__vertical-line"></div>
              
              <div className="music-area__program-list">
                <button className="music-area__program">PRODUCCIÓN MUSICAL AVANZADA</button>
                <button className="music-area__program">MASTER EN SONIDO</button>
                <button className="music-area__program">DJ PRODUCTOR</button>
              </div>
            </div>
          </div>

          {/* Barra de progreso verde que subrayaste */}
          <div className="music-area__progress-container">
            <div className="music-area__progress-bar">
              <div className="music-area__progress-fill"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductionArea;