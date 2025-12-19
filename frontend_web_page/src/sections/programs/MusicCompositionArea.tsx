import './MusicCompositionArea.css';

const MusicCompositionArea = () => {
  return (
    <section className="music-area composition-area">
      <div
        className="music-area__background-image"
        style={{
          backgroundImage: "url('/images/hero/guitarra.jpg')",
        }}
      />

      <div className="music-area__container">
        <h2 className="music-area__title">NUESTROS PROGRAMAS</h2>

        <div className="music-area__main-block">
          <h3 className="music-area__subtitle">ÁREA DE MÚSICA Y COMPOSICIÓN</h3>

          <div className="music-area__tree-container">
            <div className="music-area__vertical-line" />

            <div className="music-area__program-list">
              <button className="music-area__program">VOZ Y ESCENA </button>
              <button className="music-area__program">MÚSICA Y COMPOSICIÓN</button>
              <button className="music-area__program">TÉCNICO EN MÚSICA Y COMPOSICIÓN</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicCompositionArea;
