import "./Hero.scss";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <p className="hero__eyebrow">Développeur full-stack — Île-de-France</p>

        <h1 className="hero__title">BELLANGER Nicolas</h1>
        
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
          <a
            className="hero__button hero__button--ghost"
            href="mailto:TON_EMAIL"
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
}