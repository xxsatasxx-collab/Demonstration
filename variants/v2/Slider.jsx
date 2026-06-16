import React, { useState } from 'react';

const SLIDES = [
  { src: '/collage1.jpeg', alt: 'Аудитория', cap: 'Пленарные залы' },
  { src: '/collage2.jpeg', alt: 'Коворкинг', cap: 'Секции и воркшопы' },
  { src: '/collage3.jpeg', alt: 'Кинозал', cap: 'Медиа-показы' },
  { src: '/collage4.jpeg', alt: 'Зал', cap: 'Конференц-пространство' },
];

/* V2 — вертикальный стек: клик раскрывает слайд */
const Slider = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="slider slider-stack">
      {SLIDES.map((s, i) => (
        <button
          key={s.src}
          type="button"
          className={`stack-item${i === active ? ' is-open' : ''}`}
          onClick={() => setActive(i)}
        >
          <img src={s.src} alt={s.alt} />
          <span className="stack-cap">{s.cap}</span>
        </button>
      ))}
    </div>
  );
};

export default Slider;
