import { useState } from "react";
import "./Contact.scss";

const EMAIL = "bellanger.nicolas.pro@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <h2 className="contact__title">Parlons-en</h2>
        <p className="contact__intro">
          Une opportunité, une question, ou simplement l'envie d'échanger :
          écrivez-moi, je réponds sous 24 h.
        </p>

        <div className="contact__email">
          <a className="contact__email-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button className="contact__copy" onClick={copyEmail}>
            {copied ? "Copié ✓" : "Copier"}
          </button>
        </div>

        <div className="contact__actions">
          <a
            className="contact__button contact__button--primary"
            href="/Nicolas_BELLANGER_CV.pdf"
            download
          >
            Télécharger mon CV
          </a>
        </div>
      </div>
    </section>
  );
}
