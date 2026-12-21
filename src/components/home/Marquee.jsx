import './Marquee.css';

//Marquee text
const phrases = [
  'Wear your own way.',
  'Beyond the ordinary.',
  'Individual expression.',
  'The art of being yourself.'
];

function Marquee() {
  return (
    <section className="editorial-marquee" aria-label="Kritima Studio philosophy">
      <div className="editorial-track">
        {[0, 1].map(group => (
          <div className="editorial-group" key={group} aria-hidden={group === 1}>
            {[...phrases, ...phrases].map((phrase, index) => (
              <span className="editorial-text" key={index}>
                {phrase}<b aria-hidden="true">/</b>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
export default Marquee;