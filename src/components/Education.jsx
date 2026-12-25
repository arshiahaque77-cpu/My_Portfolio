import './Education.css';

const educationItems = [
  {
    period: '2024 – Present',
    title: 'Bachelor of Technology in Computer Science',
    institution: 'Your University Name',
    description:
      'Focusing on software engineering, databases, data structures, and full-stack web development.',
  },
  {
    period: '2026',
    title: 'CS50x: Introduction to Computer Science',
    institution: 'Harvard University (Online)',
    description:
      'Completed foundational coursework spanning C, Python, SQL, HTML, CSS, JavaScript, and algorithmic problem-solving.',
  },
];

const experienceItems = [
  {
    period: 'Summer 2026',
    title: 'Software Engineering Intern',
    institution: 'Company / Organization Name',
    description:
      'Contributed to backend API endpoints and frontend features, participated in code reviews, and practiced clean Git workflows.',
  },
];

function Education() {
  return (
    <section className="section-block education" id="education">
      <div className="container">
        <div className="education__header">
          <p className="eyebrow">Background</p>
          <h2 className="display-heading education__title">
            Education &amp; Experience
          </h2>
        </div>

        <div className="education__group">
          <h3 className="education__subheading">Education</h3>
          <div className="education__list">
            {educationItems.map((item) => (
              <article className="education__row" key={item.title}>
                <span className="education__period">{item.period}</span>
                <div className="education__details">
                  <h4 className="education__item-title">{item.title}</h4>
                  <p className="education__institution">{item.institution}</p>
                  <p className="education__description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="education__group">
          <h3 className="education__subheading">Experience</h3>
          <div className="education__list">
            {experienceItems.map((item) => (
              <article className="education__row" key={item.title}>
                <span className="education__period">{item.period}</span>
                <div className="education__details">
                  <h4 className="education__item-title">{item.title}</h4>
                  <p className="education__institution">{item.institution}</p>
                  <p className="education__description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;