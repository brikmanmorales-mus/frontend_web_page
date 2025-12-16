import { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <span className="header__logo-text">DNA MUSIC</span>
          <div className="header__logo-icon">
            {/* Icono circular - se puede reemplazar con imagen */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
        </div>
        <div className="header__right">
          <div className="header__icon">
            {/* Icono WW - se puede reemplazar con imagen */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 12h4M17 12h4M7 8h10M7 16h10" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <button 
            className={`header__hamburger ${isMenuOpen ? 'header__hamburger--open' : ''}`}
            onClick={toggleMenu}
            aria-label="Menú"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
       
      </div>
    </header>
  );
};

export default Header;

