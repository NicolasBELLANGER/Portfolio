import { useState } from "react";
import "./NavBar.scss";
import ThemeToggle from "../ToggleTheme";

const navItems = [
  { name: "À propos de moi", href: "#a-propos" },
  { name: "Mes compétences", href: "#competences" },
  { name: "Mes projets", href: "#projets" },
  { name: "Me contacter", href: "#contact" },
];

export default function NavBar() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <nav className="navigation-bar">
      <a className="navigation-bar__title" href="#top">
        BELLANGER Nicolas
      </a>
        <ul
          id="nav-list"
          className={`navigation-bar__list ${
            isMobileMenuOpen ? "navigation-bar__list--open" : ""
          }`}
        >
          {navItems.map(item => (
            <li key={item.href} className="navigation-bar__item">
              <a className="navigation-bar__link" href={item.href} onClick={closeMobile}>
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