import { useState } from "react";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "\uf007 About", href: "#about" },
    { label: "\ue796 Skills", href: "#skills" },
    { label: "\uf07b Projects", href: "#projects" },
    { label: "\uf19d Education", href: "#education" },
    { label: "\uf02d Blog", href: "#blog" },
    { label: "\uf0e0 Contact", href: "#contact" },
  ];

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
          {links.map((link) => (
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
