import Header from './components/Header'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'

/* ABOUT – VARIANTES */
import AboutYearsSection from './sections/AboutYearsSection'
import AboutTopSection from './sections/AboutTopSection'
import AboutStudentsSection from './sections/AboutStudentsSection'
import AboutCitiesSection from './sections/AboutCitiesSection'
import AboutCertificationsSection from './sections/AboutCertificationsSection'

/* RESTO DEL HOME */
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
      {/* HEADER */}
      <Header />

      {/* MAIN CONTENT */}
      <main>

        {/* HERO */}
        <HeroSection />

        {/* ABOUT – BLOQUE DE 6 PANTALLAS */}
        <AboutSection />              {/* 1. Logo + Desliza */}
        <AboutYearsSection />         {/* 2. +15 años */}
        <AboutTopSection />           {/* 3. TOP 10 ⭐ */}
        <AboutStudentsSection />      {/* 4. +15K estudiantes */}
        <AboutCitiesSection />        {/* 5. 5 ciudades */}
        <AboutCertificationsSection />{/* 6. +6K certificaciones */}

        {/* CONTENIDO RESTANTE */}
        <LocationsSection />
        <ProgramsSection />
        <BenefitsSection />
        <CertificationsSection />
        <ProgramBuilderSection />
        <AlumniSection />
        <HallOfFameSection />
        <FAQSection />

      </main>

      {/* CTA FIJO – SOLO MOBILE */}
      <div className="mobile-cta">
        <button className="mobile-cta__btn mobile-cta__btn--primary">
          ASESORÍA PERSONALIZADA
        </button>
        <button className="mobile-cta__btn mobile-cta__btn--secondary">
          ESCOGE TU PROGRAMA
        </button>
      </div>
    </>
  )
}

export default App
