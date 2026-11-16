import "./Hero.scss";
import { GITHUB_URL, LINKEDIN_URL } from "../../content/links";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <p className="hero__eyebrow">Développeur full-stack — Île-de-France</p>

        <h1 className="hero__title">Nicolas Bellanger</h1>

        <p className="hero__lead">
          Je conçois et développe des interfaces web et des applications
          mobiles, du front à l'API. Trois ans passés sur les plateformes
          digitales d'un constructeur automobile, à faire tenir du front moderne
          dans un environnement d'entreprise.
        </p>

        <p className="hero__status">
          Disponible pour un CDI en Île-de-France, ou pour une mission
          ponctuelle.
        </p>

        <div className="hero__actions">
          <a className="hero__button hero__button--primary" href="#projets">
            Voir mes projets
          </a>
          <a className="hero__button hero__button--ghost" href="#contact">
            Me contacter
          </a>
        </div>

        <ul className="hero__socials">
          <li>
            <a className="hero__social" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="hero__social" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}