import type { CSSProperties } from "react";
import "./SkillsItem.scss";

type Props = {
  name: string;
  stack: string[];
  revealDelay?: number;
};

export default function SkillItem({ name, stack, revealDelay = 0 }: Props) {
  return (
    <article
      className="skill-item"
      data-reveal
      style={{ "--reveal-delay": `${revealDelay}ms` } as CSSProperties}
    >
      <h3 className="skill-item__name">{name}</h3>

      <ul className="skill-item__stack">
        {stack.map(tech => (
          <li key={tech} className="skill-item__tech">
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
