import { siteConfig } from '../data/portfolioData';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow">Developer &amp; Builder</p>

        <h1 className="display-heading hero__title">
          {siteConfig.brandName}
        </h1>

        <p className="hero__subtitle">
          {siteConfig.tagline}
        </p>

        <div className="hero__actions">
          <a href="#projects" className="hero__btn hero__btn--primary">
            View Projects
          </a>
          <a href="#about" className="hero__btn hero__btn--secondary">
            About Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;