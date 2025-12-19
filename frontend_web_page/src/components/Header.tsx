import { useState } from "react";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          {/*cambiar logo*/}
          <div className="header__logo">
            <img
              src="/images/branding/LogoTransparente.png"
              alt="DNA Music"
              className="header__logo-image"
            />
          </div>
        </div>
        <div className="header__right">
          <button
            className={`header__hamburger ${
              isMenuOpen ? "header__hamburger--open" : ""
            }`}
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
