import "./Parcours.scss";
import { parcours } from "../../content/parcours";

export default function Parcours() {
  return (
    <div className="parcours" id="parcours">
      <h3 className="parcours__title">Mon parcours</h3>

      <ol className="parcours__list">
        {parcours.map((step, i) => (
          <li
            key={step.id}
            className="parcours__step"
            data-type={step.type}
            data-side={i % 2 === 0 ? "left" : "right"}
            data-reveal
          >
            <div className="parcours__content">
              <span className="parcours__period">{step.period}</span>
              <h4 className="parcours__step-title">{step.title}</h4>
              <p className="parcours__place">{step.place}</p>
              {step.description && (
                <p className="parcours__description">{step.description}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}