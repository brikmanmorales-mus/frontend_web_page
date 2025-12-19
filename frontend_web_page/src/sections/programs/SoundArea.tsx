import './SoundArea.css';

const SoundArea = () => {
  return (
    <section className="music-area sound-area">
      {/* Fondo */}
      <div
        className="music-area__background-image"
        style={{
          backgroundImage: "url(/images/hero/Envivo.jpg)",
        }}
      />

      <div className="music-area__container">
        <h2 className="music-area__title">NUESTROS PROGRAMAS</h2>

        <div className="music-area__main-block">
          <h3 className="music-area__subtitle">ÁREA DE SONIDO</h3>

          <div className="music-area__tree-container">
            <div className="music-area__vertical-line"></div>

            <div className="music-area__program-list">
              <button className="music-area__program">
                INGENIERÍA DE SONIDO
              </button>
              <button className="music-area__program">
                AUDIO PROFESIONAL
              </button>
              <button className="music-area__program">
                MEZCLA Y MASTERING
              </button>
            </div>
          </div>
        </div>

        <div className="music-area__progress-container">
          <div className="music-area__progress-bar">
            <div className="music-area__progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoundArea;
