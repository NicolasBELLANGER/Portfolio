import "./Project.scss";
import ProjectItem from "./ProjectItem";
import { projects } from "../../content/projects";

export default function Project() {
  return (
    <section className="projects" id="projets">
      <div className="projects__inner">
        <h2 className="projects__title">Mes projets</h2>
        <p className="projects__intro">
          Ici se trouvent quelques-uns des projets sur lesquels j'ai travaillé durant l'ensemble de mes expériences et temps libres.
        </p>

        <div className="projects__list">
          {projects.map((project, i) => (
            <ProjectItem
              key={project.id}
              {...project}
              position={i % 2 === 0 ? "left" : "right"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
