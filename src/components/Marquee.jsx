function Marquee() {
  const words = [
    'WEAR YOUR OWN WAY',
    'STYLE WITHOUT RULES',
    'BEYOND THE ORDINARY',
    'MADE FOR EVERY MOOD',
    'THE ART OF BEING YOU',
    'KRITIMA STUDIO'
  ];

  return (
    <section className="marquee" aria-label="Studio philosophy">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div
            className="marquee-group"
            key={group}
            aria-hidden={group === 1}
          >
            {words.map((word) => (
              <span key={word}>
                {word}
                <b aria-hidden="true">/</b>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Marquee;