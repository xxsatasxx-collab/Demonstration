import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Стандартный слайдер для кабинета (одинаковый во всех вариантах) */
const SLIDES = [
  { src: '/collage1.jpeg', alt: 'Аудитория' },
  { src: '/collage2.jpeg', alt: 'Коворкинг' },
  { src: '/collage3.jpeg', alt: 'Кинозал' },
  { src: '/collage4.jpeg', alt: 'Конференц-зал' },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 3000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, []);

  const goTo = (index) => {
    clearInterval(intervalRef.current);
    setCurrent(index);
    startAutoPlay();
  };

  return (
    <div className="slider slider-cabinet">
      <div className="slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {SLIDES.map((slide, i) => (
          <img key={i} src={slide.src} alt={slide.alt} className="slider-slide" />
        ))}
      </div>
      <button type="button" className="slider-btn prev" onClick={() => goTo((current - 1 + SLIDES.length) % SLIDES.length)} aria-label="Назад">
        <ChevronLeft size={20} />
      </button>
      <button type="button" className="slider-btn next" onClick={() => goTo((current + 1) % SLIDES.length)} aria-label="Вперёд">
        <ChevronRight size={20} />
      </button>
      <div className="slider-dots">
        {SLIDES.map((_, i) => (
          <button key={i} type="button" className={`slider-dot${i === current ? ' active' : ''}`} onClick={() => goTo(i)} aria-label={`Слайд ${i + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default Slider;
