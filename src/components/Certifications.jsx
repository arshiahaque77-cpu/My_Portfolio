import './Certifications.css';

const certificationsList = [
  {
    title: 'CS50x: Introduction to Computer Science',
    issuer: 'Harvard University (edX)',
    date: '2026',
    credentialUrl: '#',
  },
  {
    title: 'Certification Title Placeholder',
    issuer: 'Issuing Organization',
    date: '2026',
    credentialUrl: '#',
  },
];

function Certifications() {
  return (
    <section className="section-block certifications" id="certifications">
      <div className="container">
        <div className="certifications__header">
          <p className="eyebrow">Credentials</p>
          <h2 className="display-heading certifications__title">Certifications</h2>
        </div>

        <div className="certifications__list">
          {certificationsList.map((cert) => (
            <article className="certifications__row" key={cert.title}>
              <div className="certifications__main">
                <h3 className="certifications__item-title">{cert.title}</h3>
                <p className="certifications__issuer">{cert.issuer}</p>
              </div>

              <div className="certifications__meta">
                <span className="certifications__date">{cert.date}</span>
                <a
                  href={cert.credentialUrl}
                  className="certifications__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Credential →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;