import React, { useState, useEffect } from 'react';

const SLIDES = [
  { src: '/collage1.jpeg', alt: 'Аудитория' },
  { src: '/collage2.jpeg', alt: 'Коворкинг' },
  { src: '/collage3.jpeg', alt: 'Кинозал' },
  { src: '/collage4.jpeg', alt: 'Зал' },
];

/* V4 — сетка 2×2 с подсветкой активной ячейки */
const Slider = () => {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setLit((n) => (n + 1) % SLIDES.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="slider slider-grid4">
      {SLIDES.map((s, i) => (
        <button
          key={s.src}
          type="button"
          className={`grid-cell${i === lit ? ' lit' : ''}`}
          onClick={() => setLit(i)}
        >
          <img src={s.src} alt={s.alt} />
        </button>
      ))}
    </div>
  );
};

export default Slider;
