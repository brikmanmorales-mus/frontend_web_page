import './DJArea.css';

const DJArea = () => {
  return (
    <section className="music-area dj-area">
      <div
        className="music-area__background-image"
        style={{ backgroundImage: "url('/images/hero/dj.jpg')" }}
      />

      <div className="music-area__container">
        <h2 className="music-area__title">NUESTROS PROGRAMAS</h2>

        <div className="music-area__main-block">
          <h3 className="music-area__subtitle">ÁREA DE DJ</h3>

          <div className="music-area__tree-container">
            <div className="music-area__vertical-line" />

            <div className="music-area__program-list">
              <button className="music-area__program">DJ PROFESIONAL</button>
              <button className="music-area__program">MEZCLA DJ AVANZADA</button>
              <button className="music-area__program">DJ PARODUCTOR</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DJArea;
