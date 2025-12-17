import './SoundArea.css';

const SoundArea = () => {
  return (
    <section className="sound-area">
      {/* Background */}
      <div className="sound-area__background">
        <div
          className="sound-area__background-image"
          style={{
            backgroundImage:
              'url(/images/hero/pexels-armin-rimoldi-5553928.jpg)',
          }}
        />
      </div>

      <div className="sound-area__container">
        <h2 className="sound-area__title">NUESTROS PROGRAMAS</h2>
        <h3 className="sound-area__subtitle">ÁREA DE SONIDO</h3>

        <div className="sound-area__programs-card">
          <button className="sound-area__program">
            PRODUCCIÓN MUSICAL AVANZADA
          </button>
          <button className="sound-area__program">MASTER EN SONIDO</button>
          <button className="sound-area__program">
            MASTERIZACIÓN DE SONIDO
          </button>
        </div>
      </div>
    </section>
  );
};

export default SoundArea;
