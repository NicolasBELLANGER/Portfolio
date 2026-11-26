import Parcours from "../Parcours/Parcours";
import "./AboutMe.scss";

export default function AboutMe() {
  return (
    <section className="about-me" id="a-propos">
      <div className="about-me__inner">
        <div className="about-me__intro">
          <div className="about-me__image">
            <img
              src="/img/undraw_working-at-home_usrj.png"
              alt="Nicolas Bellanger"
              width={480}
              height={600}
              loading="lazy"
            />
          </div>

          <div className="about-me__content">
            <h2 className="about-me__title">À propos de moi</h2>
            <p className="about-me__text">
              J'ai écrit mes premières lignes de code au lycée. Le vrai déclic
              est venu plus tard, avec un cours de développement web pendant mes
              études : pour la première fois, ce que j'écrivais s'affichait, se
              cliquait, servait à quelqu'un. J'ai réorienté mon parcours dans la
              foulée, vers un bachelor puis un mastère spécialisés.
            </p>
            <p className="about-me__text">
              Ce qui me motive depuis, c'est de pouvoir construire mes propres
              outils plutôt que de dépendre de ceux des autres. Norra est né
              exactement comme ça : les applications de partage de dépenses ne
              me convenaient plus, alors j'ai commencé à écrire la mienne.
              L'alternance chez INNOCEAN, sur les plateformes Hyundai France,
              m'a appris l'autre versant du métier à savoir faire tenir ce qu'on
              construit dans un environnement qu'on ne maîtrise pas.
            </p>
            <p className="about-me__text">
              En dehors, je joue beaucoup aux jeux vidéo, au point d'avoir
              prototypé quelques jeux de mon côté, et je fais du sport
              régulièrement.
            </p>
          </div>
        </div>

        <Parcours />
      </div>
    </section>
  );
}
