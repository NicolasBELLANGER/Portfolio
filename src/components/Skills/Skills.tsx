import SkillItem from "./SkillsItem";
import "./Skills.scss";
import { skills } from "../../content/skills";

export default function Skills() {
  return (
    <section className="skills" id="competences">
      <div className="skills__inner">
        <h2 className="skills__title">Mes compétences</h2>
        <p className="skills__intro">
          Voici quelques-unes des technologies avec lesquelles j'ai travaillé durant mes projets :
        </p>
        <div className="skills__list">
          {skills.map((skill, i) => (
            // Décalage par colonne pour que chaque ligne apparaisse en cascade
            <SkillItem key={skill.id} {...skill} revealDelay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
