import "./Footer.scss";

export default function Footer() {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <p className="footer__text">© {currentYear} BELLANGER Nicolas.</p>
            <div className="footer__links">
                <a className="footer__link" href="https://www.linkedin.com/in/nicolas-bellanger-2803b0232/">Linkedin</a>
                <a className="footer__link" href="https://github.com/NicolasBELLANGER">GitHub</a>
                <a className="footer__link" href="mailto:bellanger.nicolas.pro@gmail.com">
                    bellanger.nicolas.pro@gmail.com
                </a>
            </div>
        </footer>
    );
}