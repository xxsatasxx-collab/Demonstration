import React, { useState, useEffect } from 'react';

const SLIDES = [
  { src: '/collage1.jpeg', alt: 'Аудитория' },
  { src: '/collage2.jpeg', alt: 'Коворкинг' },
  { src: '/collage3.jpeg', alt: 'Кинозал' },
  { src: '/collage4.jpeg', alt: 'Зал' },
];

/* V3 — плавное затухание */
const Slider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="slider slider-fade">
      {SLIDES.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          className={`fade-slide${i === current ? ' visible' : ''}`}
        />
      ))}
      <div className="fade-bar">
        {SLIDES.map((_, i) => (
          <button key={i} type="button" className={`fade-tick${i === current ? ' on' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </div>
  );
};

export default Slider;
