import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, Film, CalendarCheck, Moon } from 'lucide-react';
import HomeSlider from '../components/HomeSlider';
import Footer from '../components/Footer';

const VENUES = [
  { name: 'Аудитория', img: '/collage5.jpeg', desc: 'Главный зал для пленарных сессий.', icon: Building2 },
  { name: 'Коворкинг', img: '/1686219637_en-idei-club-p-t.jpg', desc: 'Модульные зоны для групп.', icon: Users },
  { name: 'Кинозал', img: '/1686676944_elles-top-p-letnyaya-ploshcha.jpg', desc: 'Экран и акустика.', icon: Film },
];

const MainPage = () => {
  const isLoggedIn = !!localStorage.getItem('token');
  return (
    <div className="main-page layout-v4">
      <section className="dark-hero">
        <nav className="main-nav nav-ghost">
          <Link to="/" className="main-nav-logo"><img src="/logo (2).png" alt="" /><span>Конференции.РФ</span></Link>
          <div className="main-nav-links">
            {isLoggedIn ? <Link to="/cabinet" className="btn-nav btn-nav-fill">Кабинет</Link> : (
              <><Link to="/login" className="btn-nav btn-nav-outline">Войти</Link><Link to="/register" className="btn-nav btn-nav-fill">Регистрация</Link></>
            )}
          </div>
        </nav>
        <div className="dark-hero-inner">
          <div className="dark-hero-text">
            <Moon size={18} className="moon-icon" />
            <h1>Ночной режим бронирования</h1>
            <p>Выберите площадку и оставьте заявку — администратор свяжется с вами.</p>
            <Link to="/register" className="hero-cta"><CalendarCheck size={18} /> Создать заявку</Link>
          </div>
          <div className="dark-hero-grid"><HomeSlider /></div>
        </div>
      </section>
      <section className="main-section venue-stack">
        <div className="section-inner">
          <h2>Помещения — стек карточек</h2>
          {VENUES.map((v, i) => {
            const Icon = v.icon;
            return (
              <article className="stack-venue" key={v.name} style={{ '--i': i }}>
                <img src={v.img} alt={v.name} />
                <div>
                  <h3><Icon size={17} /> {v.name}</h3>
                  <p>{v.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MainPage;
