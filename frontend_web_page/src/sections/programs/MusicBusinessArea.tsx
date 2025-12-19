import './MusicBusinessArea.css';

const MusicBusinessArea = () => {
  return (
    <section className="music-area">
      
      {/* Fondo */}
      <div
        className="music-area__background-image"
        style={{ backgroundImage: "url('/images/hero/Business.jpg')" }}
      />

      <div className="music-area__container">

        {/* Título superior */}
        <h2 className="music-area__title">
          NUESTROS PROGRAMAS
        </h2>

        {/* Bloque principal */}
        <div className="music-area__main-block">

          <h3 className="music-area__subtitle">
         ÁREA MUSIC BUSINESS
          </h3>

          <div className="music-area__tree-container">

            <div className="music-area__vertical-line" />

            <div className="music-area__program-list">

              <div className="music-area__program">
               EMPRESARIO DE LA MÚSICA 
              </div>

              <div className="music-area__program">
               MARKETING Y REDES PARA ARTISTAS 
              </div>

              <div className="music-area__program">
                EL NEGOCIO DE LA MÚSICA
              </div>

            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="music-area__progress-container">
          <div className="music-area__progress-bar">
            <div className="music-area__progress-fill" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default MusicBusinessArea;
