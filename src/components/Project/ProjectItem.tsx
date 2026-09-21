import "./ProjectItem.scss";

type Props = {
  title: string;
  description: string;
  imageUrl: string;
  projectUrl?: string;
  stack: string[];
  position?: "left" | "right";
};

export default function ProjectItem({
  title,
  description,
  imageUrl,
  projectUrl,
  stack,
  position = "left",
}: Props) {
  return (
    <article className="project-item" data-position={position}>
      <img
        className="project-item__image"
        src={imageUrl}
        alt={`Aperçu du projet ${title}`}
        loading="lazy"
      />

      <div className="project-item__content">
        <h3 className="project-item__title">{title}</h3>
        <p className="project-item__description">{description}</p>

        <ul className="project-item__stack">
          {stack.map(tech => (
            <li key={tech} className="project-item__tech">
              {tech}
            </li>
          ))}
        </ul>

        {projectUrl && (
          <a className="project-item__link" href={projectUrl}>
            Voir le projet
          </a>
        )}
      </div>
    </article>
  );
}