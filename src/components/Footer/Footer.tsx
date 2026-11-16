import "./Footer.scss";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../../content/links";

export default function Footer() {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <p className="footer__text">© {currentYear} Nicolas Bellanger.</p>
            <div className="footer__links">
                <a className="footer__link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="footer__link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="footer__link" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                </a>
            </div>
        </footer>
    );
}