import React, { useState } from 'react';

const SLIDES = [
  { src: '/collage1.jpeg', alt: 'Аудитория' },
  { src: '/collage2.jpeg', alt: 'Коворкинг' },
  { src: '/collage3.jpeg', alt: 'Кинозал' },
  { src: '/collage4.jpeg', alt: 'Зал' },
];

/* V5 — превью + миниатюры справа */
const Slider = () => {
  const [current, setCurrent] = useState(0);

  return (
    <div className="slider slider-film">
      <div className="film-main">
        <img src={SLIDES[current].src} alt={SLIDES[current].alt} />
        <span className="film-label">{SLIDES[current].alt}</span>
      </div>
      <div className="film-thumbs">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={`film-thumb${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
          >
            <img src={s.src} alt={s.alt} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
