import './DJArea.css';

const DJArea = () => {
  return (
    <section className="dj-area">
      {/* Fondo con imagen */}
      <div className="dj-area__background">
        <div
          className="dj-area__background-image"
          style={{
            backgroundImage:
              'url(/images/hero/pexels-jedidiahjordan-30331067.jpg)',
          }}
        />
      </div>

      <div className="dj-area__container">
        <h2 className="dj-area__title">NUESTROS PROGRAMAS</h2>
        <h3 className="dj-area__subtitle">ÁREA DE DJ</h3>

        <div className="dj-area__programs-card">
          <button className="dj-area__program">DJ PROFESIONAL</button>
          <button className="dj-area__program">MEZCLA DJ AVANZADA</button>
          <button className="dj-area__program">DJ PRODUCTOR</button>
        </div>
      </div>
    </section>
  );
};

export default DJArea;
