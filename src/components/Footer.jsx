import { siteConfig } from '../data/portfolioData';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{siteConfig.brandName}</p>
          <p className="footer__copy">© {year} All rights reserved.</p>
        </div>

        <nav className="footer__links" aria-label="Footer links">
          <a href="mailto:your.email@example.com" className="footer__link">
            Email
          </a>
          <a
            href="https://github.com/"
            className="footer__link"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            className="footer__link"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;