import './Projects.css';

const projectsList = [
  {
    title: 'CampusCompass 2.0',
    year: '2026',
    status: 'In Progress',
    description:
      'A full-stack rebuild of CampusCompass from scratch—featuring authentication, syllabus parsing, cloud storage, automated testing, and a clean React frontend.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
    repoUrl: 'https://github.com/',
  },
  {
    title: 'CampusCompass 1.0',
    year: '2026',
    status: 'Shipped',
    description:
      'The initial published version of CampusCompass built to help students organize academic life, courses, and schedules in one place.',
    stack: ['Python', 'HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/',
  },
  {
    title: 'Hangman',
    year: '2026',
    status: 'Completed',
    description:
      'An interactive command-line / coding project implementing classic Hangman game logic, state tracking, and clean input validation.',
    stack: ['Python', 'Git'],
    repoUrl: 'https://github.com/',
  },
];

function Projects() {
  return (
    <section className="section-block projects" id="projects">
      <div className="container">
        <div className="projects__header">
          <p className="eyebrow">Selected Work</p>
          <h2 className="display-heading projects__title">Projects</h2>
        </div>

        <div className="projects__grid">
          {projectsList.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-card__meta">
                <span className="project-card__year">{project.year}</span>
                <span className="project-card__status">{project.status}</span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__description">{project.description}</p>

              <ul className="project-card__stack">
                {project.stack.map((tech) => (
                  <li className="project-card__tag" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href={project.repoUrl}
                className="project-card__link"
                target="_blank"
                rel="noreferrer"
              >
                View Repository →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;