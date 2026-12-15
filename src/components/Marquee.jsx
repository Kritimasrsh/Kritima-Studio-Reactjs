function Marquee() {
  const words = [
    'TIMELESS STYLE',
    'MODERN ESSENTIALS',
    'CURATED COLLECTIONS',
    'EVERYDAY ELEGANCE',
    'INDIVIDUAL EXPRESSION',
    'KRITIMA STUDIO'
  ];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 1}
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
    </div>
  );
}

export default Marquee;