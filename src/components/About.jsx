import './About.css';

function About() {
  return (
    <section className="section-block about" id="about">
      <div className="container about__grid">
        <div className="about__header">
          <p className="eyebrow">About</p>
          <h2 className="display-heading about__title">
            Building software that feels clear and intentional.
          </h2>
        </div>

        <div className="about__content">
          <p className="about__lead">
            I’m Arshia Haque, a developer focused on turning complex ideas into clean,
            maintainable full-stack applications.
          </p>
          <p className="about__body">
            From designing REST APIs with Python and FastAPI to crafting responsive
            interfaces in React, I care just as much about the architecture under the
            hood as the polish on screen. Every project I build is an exercise in
            clarity—writing readable code, documenting decisions, and sweating the
            small visual details.
          </p>

          <div className="about__highlights">
            <div className="about__stat">
              <span className="about__stat-label">Focus</span>
              <span className="about__stat-value">Full-Stack Web Dev</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-label">Core Stack</span>
              <span className="about__stat-value">Python, FastAPI, PostgreSQL, React</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-label">Workflow</span>
              <span className="about__stat-value">Git, Clean Commits &amp; Iterative Design</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;