import { useEffect, useRef, useState } from "react";
import "./NavBar.scss";
import ThemeToggle from "../ToggleTheme";
import { useActiveSection } from "../../hooks/useReveal";

const navItems = [
  { name: "Mes projets", href: "#projets" },
  { name: "À propos de moi", href: "#a-propos" },
  { name: "Mon parcours", href: "#parcours" },
  { name: "Mes compétences", href: "#competences" },
  { name: "Me contacter", href: "#contact" },
];

const sectionIds = navItems.map(item => item.href.slice(1));

export default function NavBar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const activeSection = useActiveSection(sectionIds);
  const closeMobile = () => setMobileMenuOpen(false);

  // Ferme le menu mobile avec Échap ou au clic en dehors de la barre
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMobileMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="navigation-bar" ref={navRef}>
      <a className="navigation-bar__title" href="#top">
        Nicolas Bellanger
      </a>
        <ul
          id="nav-list"
          className={`navigation-bar__list ${
            isMobileMenuOpen ? "navigation-bar__list--open" : ""
          }`}
        >
          {navItems.map(item => (
            <li key={item.href} className="navigation-bar__item">
              <a
                className="navigation-bar__link"
                href={item.href}
                aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
                onClick={closeMobile}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      <div className="navigation-bar__controls">
        <ThemeToggle />
        <button
          className="navigation-bar__burger"
          aria-expanded={isMobileMenuOpen}
          aria-controls="nav-list"
          aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMobileMenuOpen(o => !o)}
        >
          <span className="navigation-bar__burger-bar" />
          <span className="navigation-bar__burger-bar" />
          <span className="navigation-bar__burger-bar" />
        </button>
      </div>
    </nav>
  );
}