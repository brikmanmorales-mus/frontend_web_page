import './MusicCompositionArea.css';

const MusicCompositionArea = () => {
  return (
    <section className="music-composition-area">
      {/* Fondo con imagen de artista y luces rojas/rosas */}
      <div className="music-composition-area__background">
  <div
    className="music-composition-area__background-image"
    style={{
      backgroundImage:
        'url(/images/hero/pexels-fernanda-araujo-333884374-13919082.jpg)',
    }}
  />
</div>

      
      <div className="music-composition-area__container">
        <h2 className="music-composition-area__title">NUESTROS PROGRAMAS</h2>
        <h3 className="music-composition-area__subtitle">ÁREA DE MÚSICA Y COMPOSICIÓN</h3>
        
        <div className="music-composition-area__programs-card">
          <button className="music-composition-area__program">VOZ Y ESCENA</button>
          <button className="music-composition-area__program">MÚSICA Y COMPOSICIÓN</button>
          <button className="music-composition-area__program">TÉCNICO EN MÚSICA Y COMPOSICIÓN</button>
        </div>
      </div>
    </section>
  );
};

export default MusicCompositionArea;

