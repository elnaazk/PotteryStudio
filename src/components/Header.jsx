import { useState } from "react";
import EditNameModal from "./EditNameModal.jsx";

function Header({ currentPage, setCurrentPage, theme, onToggleTheme, displayName, setDisplayName }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">🏺</span>
        <span>Elnaz Clay Studio</span>
      </div>

      <div className="header__nav-area">
        <div className={`nav ${menuOpen ? "nav--open" : ""}`}>
          <button
            type="button"
            className="header__menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle main navigation"
          >
            <span>☰</span>
          </button>

          <div className="nav__list" aria-label="Main">
            <button
              type="button"
              className={`nav__button ${currentPage === "home" ? "nav__button--active" : ""}`}
              onClick={() => handleNavClick("home")}
            >
              Home
            </button>

            <button
              type="button"
              className={`nav__button ${currentPage === "gallery" ? "nav__button--active" : ""}`}
              onClick={() => handleNavClick("gallery")}
            >
              Gallery
            </button>

            <button
              type="button"
              className={`nav__button ${currentPage === "about" ? "nav__button--active" : ""}`}
              onClick={() => handleNavClick("about")}
            >
              About
            </button>

            <button
              type="button"
              className={`nav__button ${currentPage === "contact" ? "nav__button--active" : ""}`}
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </button>
          </div>
        </div>

        <button
          type="button"
          className="header__theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
        >
          <span>{theme === "light" ? "🌞" : "🌙"}</span>
          <span>{theme === "light" ? "Light" : "Dark"}</span>
        </button>

        <p className="header__greeting" aria-label={`Hello, ${displayName}`}>
          Hello, {displayName}
        </p>

        {/* NEW — Modal button */}
        <EditNameModal displayName={displayName} setDisplayName={setDisplayName} />
      </div>
    </header>
  );
}

export default Header;