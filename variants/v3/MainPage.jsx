import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, Film, CalendarCheck, Leaf } from 'lucide-react';
import HomeSlider from '../components/HomeSlider';
import Footer from '../components/Footer';

const ROWS = [
  { name: 'Аудитория', img: '/collage5.jpeg', desc: 'Пленарные заседания до 200 человек.', icon: Building2, side: 'left' },
  { name: 'Коворкинг', img: '/1686219637_en-idei-club-p-t.jpg', desc: 'Секции и командная работа.', icon: Users, side: 'right' },
  { name: 'Кинозал', img: '/1686676944_elles-top-p-letnyaya-ploshcha.jpg', desc: 'Проектор и звук для показов.', icon: Film, side: 'left' },
];

const MainPage = () => {
  const isLoggedIn = !!localStorage.getItem('token');
  return (
    <div className="main-page layout-v3">
      <div className="banner-strip">
        <HomeSlider />
      </div>
      <nav className="main-nav nav-over">
        <Link to="/" className="main-nav-logo"><img src="/logo (2).png" alt="" /><span>Конференции.РФ</span></Link>
        <div className="main-nav-links">
          {isLoggedIn ? <Link to="/cabinet" className="btn-nav btn-nav-fill"><LayoutDashboard size={16} /> Кабинет</Link> : (
            <><Link to="/login" className="btn-nav btn-nav-outline">Войти</Link><Link to="/register" className="btn-nav btn-nav-fill">Регистрация</Link></>
          )}
        </div>
      </nav>
      <section className="intro-band">
        <Leaf size={20} className="intro-icon" />
        <h1>Ура! Бронируем залы!</h1>
        <p>Просто, ярко и понятно — выбери зал и отправь заявку.</p>
        <Link to="/register" className="hero-cta hero-cta-sm"><CalendarCheck size={18} /> Забронировать</Link>
      </section>
      <section className="zigzag-section">
        {ROWS.map((r) => {
          const Icon = r.icon;
          return (
            <article className={`zigzag-row zigzag-${r.side}`} key={r.name}>
              <div className="zigzag-img"><img src={r.img} alt={r.name} /></div>
              <div className="zigzag-text">
                <h3><Icon size={18} /> {r.name}</h3>
                <p>{r.desc}</p>
              </div>
            </article>
          );
        })}
      </section>
      <Footer />
    </div>
  );
};

export default MainPage;
