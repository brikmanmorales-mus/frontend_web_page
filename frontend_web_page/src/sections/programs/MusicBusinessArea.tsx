import './MusicBusinessArea.css';

const MusicBusinessArea = () => {
  return (
    <section className="music-business-area">
      {/* Background */}
      <div className="music-business-area__background">
        <div
          className="music-business-area__background-image"
          style={{
            backgroundImage:
              'url(/images/hero/pexels-dmitry-rodionov-20107151.jpg)',
          }}
        />
      </div>

      <div className="music-business-area__container">
        <h2 className="music-business-area__title">NUESTROS PROGRAMAS</h2>
        <h3 className="music-business-area__subtitle">
          ÁREA DE MUSIC BUSINESS
        </h3>

        <div className="music-business-area__programs-card">
          <button className="music-business-area__program">
            EMPRESARIO DE LA MÚSICA
          </button>
          <button className="music-business-area__program">
            MARKETING Y REDES PARA ARTISTAS
          </button>
          <button className="music-business-area__program">
            EL NEGOCIO DE LA MÚSICA
          </button>
        </div>
      </div>
    </section>
  );
};

export default MusicBusinessArea;
