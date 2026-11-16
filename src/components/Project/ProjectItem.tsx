import "./ProjectItem.scss";

type Props = {
  title: string;
  context: string;
  description: string;
  result?: string;
  imageUrl: string;
  projectUrl?: string;
  stack: string[];
  position?: "left" | "right";
};

export default function ProjectItem({
  title,
  context,
  description,
  result,
  imageUrl,
  projectUrl,
  stack,
  position = "left",
}: Props) {
  return (
    <article className="project-item" data-position={position} data-reveal>
      <img
        className="project-item__image"
        src={imageUrl}
        alt={`Aperçu du projet ${title}`}
        loading="lazy"
      />

      <div className="project-item__content">
        <p className="project-item__context">{context}</p>
        <h3 className="project-item__title">{title}</h3>
        <p className="project-item__description">{description}</p>
        {result && <p className="project-item__result">{result}</p>}

        <ul className="project-item__stack">
          {stack.map(tech => (
            <li key={tech} className="project-item__tech">
              {tech}
            </li>
          ))}
        </ul>

        {projectUrl && (
          <a
            className="project-item__link"
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le projet
            <span className="project-item__arrow" aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </article>
  );
}