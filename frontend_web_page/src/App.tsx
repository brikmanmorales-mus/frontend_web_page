import Header from './components/Header'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import LocationsSection from './sections/LocationsSection'
import ProgramsSection from './sections/ProgramsSection'
import BenefitsSection from './sections/BenefitsSection'
import CertificationsSection from './sections/CertificationsSection'
import ProgramBuilderSection from './sections/ProgramBuilderSection'
import AlumniSection from './sections/AlumniSection'
import HallOfFameSection from './sections/HallOfFameSection'
import FAQSection from './sections/FAQSection'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <LocationsSection />
        <ProgramsSection />
        <BenefitsSection />
        <CertificationsSection />
        <ProgramBuilderSection />
        <AlumniSection />
        <HallOfFameSection />
        <FAQSection />
      </main>
    </>
  )
}

export default App
