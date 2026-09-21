import SkillItem from "./SkillsItem";
import "./Skills.scss";
import { skills } from "../../content/skills";
import { useReveal } from "../../hooks/useReveal";

export default function Skills() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={`skills ${visible ? "skills--visible" : ""}`} id="competences">
      <div className="skills__inner">
        <h2 className="skills__title">Mes compétences</h2>
        <p className="skills__intro">
          Voici quelques-unes des technologies avec lesquelles j'ai travaillé durant mes projets :
        </p>
        <div className="skills__list">
          {skills.map(skill => (
            <SkillItem key={skill.id} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
