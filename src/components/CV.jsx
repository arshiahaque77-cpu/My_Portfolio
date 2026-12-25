import './CV.css';

function CV() {
  return (
    <section className="section-block cv" id="cv">
      <div className="container cv__inner">
        <div className="cv__text">
          <p className="eyebrow">Resume</p>
          <h2 className="display-heading cv__title">Curriculum Vitae</h2>
          <p className="cv__description">
            A concise overview of my education, internships, technical stack, and
            selected software engineering projects.
          </p>
        </div>

        <div className="cv__actions">
          <a
            href="/cv.pdf"
            className="cv__btn cv__btn--primary"
            target="_blank"
            rel="noreferrer"
          >
            View / Download CV
          </a>
        </div>
      </div>
    </section>
  );
}

export default CV;