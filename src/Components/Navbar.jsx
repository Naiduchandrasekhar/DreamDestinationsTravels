import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown, FiGlobe, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { navLinks } from "../utils/navigation";
import { DreamDestinationLogo } from "../utils/images";
import { useTranslation } from "../hooks/useTranslation";
import { useTheme } from "../context/ThemeContext";
import { setLanguage } from "../store/languageSlice";
import { availableLanguages } from "../utils/languages";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const langRef = useRef(null);
  const location = useLocation();
  const pathName = location?.pathname;
  const { t, lang } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch();

  const changeLanguage = (code) => {
    dispatch(setLanguage(code));
    setLangOpen(false);
  };

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setScrollProgress(Math.min(100, Math.max(0, progress)));
    setIsScrolled(scrollTop > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isLight = theme === "light";

  return (
    <header className={`navbar-dd ${isScrolled ? "scrolled" : ""}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="nav-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <div className="container-dd nav-inner">
        <Link to="/" className="nav-brand-link" aria-label="Dream Destinations Travels Home">
          <img
            className="DreamDestinationLogo"
            src={DreamDestinationLogo}
            alt="Dream Destinations Travels logo"
            width="132"
            height="44"
          />
        </Link>

        <nav className="nav-links-desktop" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = pathName === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link-dd ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions-dd">
          {/* Accessible Sun / Moon Theme Toggle */}
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            aria-pressed={isLight}
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isLight ? (
                <motion.span
                  key="sun"
                  className="theme-icon-wrap"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiSun size={17} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  className="theme-icon-wrap"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiMoon size={16} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <div className="lang-dropdown lang-desktop" ref={langRef}>
            <button
              type="button"
              className="lang-btn"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Select language"
              onClick={() => setLangOpen((prev) => !prev)}
            >
              <FiGlobe size={14} aria-hidden="true" />
              <span>{lang.toUpperCase()}</span>
              <FiChevronDown size={14} aria-hidden="true" />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  className="lang-menu"
                  role="listbox"
                  aria-label="Language options"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                >
                  {availableLanguages.map((l) => (
                    <li key={l.code} role="option" aria-selected={lang === l.code}>
                      <button
                        type="button"
                        className={lang === l.code ? "active" : ""}
                        onClick={() => changeLanguage(l.code)}
                      >
                        {l.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="menu-toggle-dd"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              id="mobile-nav-drawer"
              className="mobile-menu-dd"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-menu-header">
                <img
                  className="DreamDestinationLogo"
                  src={DreamDestinationLogo}
                  alt="Dream Destinations Travels logo"
                  width="120"
                  height="40"
                />
                <button
                  type="button"
                  className="dd-close-btn"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <FiX size={20} />
                </button>
              </div>

              <nav className="mobile-menu-nav" aria-label="Mobile primary navigation">
                {navLinks.map((link) => {
                  const isActive = pathName === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`nav-link-dd ${isActive ? "active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {t(link.key)}
                    </Link>
                  );
                })}
              </nav>

              <div className="mobile-menu-footer">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.1rem" }}>
                  <span className="text-muted-dd" style={{ fontSize: "0.85rem", fontWeight: 500 }}>
                    Appearance
                  </span>
                  <button
                    type="button"
                    className="btn-ghost btn-sm-dd"
                    onClick={toggleTheme}
                    aria-pressed={isLight}
                  >
                    {isLight ? <FiSun size={15} aria-hidden="true" /> : <FiMoon size={15} aria-hidden="true" />}
                    {isLight ? "Light Mode" : "Dark Mode"}
                  </button>
                </div>

                <div className="text-muted-dd" style={{ fontSize: "0.82rem", marginBottom: "0.65rem" }}>
                  Language
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {availableLanguages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      className={lang === l.code ? "btn-brand btn-sm-dd" : "btn-ghost btn-sm-dd"}
                      onClick={() => changeLanguage(l.code)}
                      aria-pressed={lang === l.code}
                    >
                      {l.code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
