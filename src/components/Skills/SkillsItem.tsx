import "./SkillsItem.scss";

type Props = {
  name: string;
  stack: string[];
};

export default function SkillItem({ name, stack }: Props) {
  return (
    <article className="skill-item">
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