import './BeyondCode.css';

const beyondItems = [
  {
    label: 'Interest 01',
    title: 'Add a Personal Interest',
    description:
      'A short note about something you love outside of engineering—reading, photography, music, travel, or anything else that shapes how you think.',
  },
  {
    label: 'Interest 02',
    title: 'Creative Pursuits',
    description:
      'Drop in a favorite project, hobby, or moment here during the polish pass, along with a photo if you’d like.',
  },
  {
    label: 'Interest 03',
    title: 'Currently Exploring',
    description:
      'A quick snapshot of a book you’re reading, a place you want to visit, or a new skill you’re picking up just for fun.',
  },
];

function BeyondCode() {
  return (
    <section className="section-block beyond" id="beyond-the-code">
      <div className="container">
        <div className="beyond__header">
          <p className="eyebrow">Personal</p>
          <h2 className="display-heading beyond__title">Beyond the Code</h2>
        </div>

        <div className="beyond__grid">
          {beyondItems.map((item) => (
            <article className="beyond__card" key={item.label}>
              <span className="beyond__label">{item.label}</span>
              <h3 className="beyond__item-title">{item.title}</h3>
              <p className="beyond__description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BeyondCode;