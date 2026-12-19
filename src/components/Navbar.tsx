import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { MdArrowOutward } from "react-icons/md";
import { PROFILE } from "../data/portfolio";
import "./styles/Navbar.css";

const NAV_LINKS = [
  { label: "À propos", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Parcours", href: "#career" },
  { label: "Projets", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const ids = ["about", "services", "career", "work", "stack", "contact"];
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`nav-wrap ${scrolled ? "nav-scrolled" : ""}`}>
      <nav className="nav-pill" aria-label="Navigation principale">
        <a href="#top" className="nav-brand" onClick={handleLinkClick}>
          <span className="nav-logo-badge">{PROFILE.monogram}</span>
          <span className="nav-brand-text">{PROFILE.fullName}</span>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeId === id ? "is-active" : ""}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <a href={`mailto:${PROFILE.email}`} className="nav-cta">
            <span>Écrire</span>
            <MdArrowOutward />
          </a>

          <button
            type="button"
            className="nav-burger"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-mobile-panel">
          <ul className="nav-mobile-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={handleLinkClick}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-mobile-footer">
            <a href={`mailto:${PROFILE.email}`} className="nav-mobile-meta">
              {PROFILE.email}
            </a>
            <a href={`tel:${PROFILE.phone}`} className="nav-mobile-meta">
              {PROFILE.phoneFormatted}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
