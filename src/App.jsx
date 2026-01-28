import { useState } from "react";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [theme, setTheme] = useState("light");
  const [displayName, setDisplayName] = useState("friend");

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const renderPage = () => {
    if (currentPage === "gallery") {
      return <GalleryPage />;
    }
    if (currentPage === "about") {
      return <AboutPage />;
    }
    if (currentPage === "contact") {
      return (
        <ContactPage
          displayName={displayName}
          setDisplayName={setDisplayName}
        />
      );
    }
    return <HomePage />;
  };

  return (
    <div className={`app theme--${theme}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="app-shell">
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          theme={theme}
          onToggleTheme={handleThemeToggle}
          displayName={displayName}
          setDisplayName={setDisplayName}
        />

        <main id="main-content" className="main">
          <div className="main__inner">{renderPage()}</div>
        </main>

        <footer className="footer">
          <p className="footer__text">Elnaz Clay Studio · 2025</p>
        </footer>
      </div>
    </div>
  );
}

export default App;