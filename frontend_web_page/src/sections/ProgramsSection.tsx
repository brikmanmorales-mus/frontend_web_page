import './ProgramsSection.css';
import ProductionArea from './programs/ProductionArea';
import DJArea from './programs/DJArea';
import MusicCompositionArea from './programs/MusicCompositionArea';
import SoundArea from './programs/SoundArea';
import MusicBusinessArea from './programs/MusicBusinessArea';
import CTAButton from '../components/CTAButton';

const ProgramsSection = () => {
  return (
    <>
      <ProductionArea />
      <DJArea />
      <MusicCompositionArea />
      <SoundArea />
      <MusicBusinessArea />
      <section className="programs-cta">
        <div className="programs-cta__container">
          <CTAButton />
          <CTAButton text="ESCOGE TU PROGRAMA" variant="secondary" />
        </div>
      </section>
    </>
  );
};

export default ProgramsSection;
