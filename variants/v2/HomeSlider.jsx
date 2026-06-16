import React, { useState, useEffect } from 'react';

const SLIDES = [
  { src: '/collage1.jpeg', alt: 'Аудитория', cap: 'Пленарные залы' },
  { src: '/collage2.jpeg', alt: 'Коворкинг', cap: 'Секции и воркшопы' },
  { src: '/collage3.jpeg', alt: 'Кинозал', cap: 'Медиа-показы' },
  { src: '/collage4.jpeg', alt: 'Зал', cap: 'Конференц-пространство' },
];

/* V2 — корпоративный: одно фото + полоска миниатюр снизу */
const HomeSlider = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[active];

  return (
    <div className="v2-showcase">
      <div className="v2-showcase-main">
        <img key={slide.src} src={slide.src} alt={slide.alt} />
        <span className="v2-showcase-cap">{slide.cap}</span>
      </div>
      <div className="v2-showcase-thumbs">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={`v2-thumb${i === active ? ' active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={s.alt}
          >
            <img src={s.src} alt={s.alt} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomeSlider;
