import { useState } from "react";
import { NAV_LINKS } from "../constants/portfolio";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-brand" style={{ color: "var(--mauve)" }}>
          xshubhamg@tui❯
        </a>

        <div className="navbar-actions-mobile">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            {...{ "variant-": "mauve" }}
          >
            {isDark ? "\uf185" : "\uf186"}
          </button>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
          <button
            className="theme-toggle desktop-only"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            {...{ "variant-": "mauve" }}
          >
            {isDark ? "\uf185" : "\uf186"}
          </button>
        </div>
      </div>
    </nav>
  );
}
