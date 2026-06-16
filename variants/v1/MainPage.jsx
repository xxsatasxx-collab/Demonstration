import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, Film, CreditCard, QrCode, Landmark, MapPin, Phone, CalendarCheck } from 'lucide-react';
import HomeSlider from '../components/HomeSlider';
import Footer from '../components/Footer';

const VENUES = [
  { name: 'Аудитория', img: '/collage5.jpeg', desc: 'До 200 участников. Пленарные заседания и доклады.', icon: Building2 },
  { name: 'Коворкинг', img: '/1686219637_en-idei-club-p-t.jpg', desc: 'Секции, воркшопы, неформальное общение.', icon: Users },
  { name: 'Кинозал', img: '/1686676944_elles-top-p-letnyaya-ploshcha.jpg', desc: 'Презентации и медиа-мероприятия.', icon: Film },
];

const MainPage = () => {
  const isLoggedIn = !!localStorage.getItem('token');
  return (
    <div className="main-page layout-v1">
      <nav className="main-nav">
        <Link to="/" className="main-nav-logo"><img src="/logo (2).png" alt="" /><span>Конференции.РФ</span></Link>
        <div className="main-nav-links">
          {isLoggedIn ? (
            <Link to="/cabinet" className="btn-nav btn-nav-fill"><LayoutDashboard size={16} /> Кабинет</Link>
          ) : (
            <>
              <Link to="/login" className="btn-nav btn-nav-outline">Войти</Link>
              <Link to="/register" className="btn-nav btn-nav-fill">Регистрация</Link>
            </>
          )}
        </div>
      </nav>
      <section className="hero hero-center">
        <h1>Конференции.РФ</h1>
        <p>Бронирование аудитории, коворкинга и кинозала для всероссийских конференций.</p>
        <div className="hero-slider"><HomeSlider /></div>
        <Link to="/register" className="hero-cta"><CalendarCheck size={20} /> Забронировать</Link>
      </section>
      <section className="main-section">
        <div className="section-inner">
          <h2><Building2 size={22} /> Помещения</h2>
          <div className="venues-grid">
            {VENUES.map((v) => {
              const Icon = v.icon;
              return (
                <article className="venue-card" key={v.name}>
                  <img src={v.img} alt={v.name} />
                  <div className="venue-card-body"><h3><Icon size={16} /> {v.name}</h3><p>{v.desc}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="main-section section-muted">
        <div className="section-inner info-grid">
          <div className="info-card">
            <h3><CreditCard size={18} /> Оплата</h3>
            <ul className="info-list">
              <li><QrCode size={15} /> Предоплата по QR</li>
              <li><CreditCard size={15} /> Карта МИР</li>
              <li><Landmark size={15} /> В офисе</li>
            </ul>
          </div>
          <div className="info-card">
            <h3><MapPin size={18} /> Контакты</h3>
            <ul className="info-list">
              <li><MapPin size={15} /> Москва, ул. Большая Ордынка, 15</li>
              <li><Phone size={15} /> +7 (495) 123-45-67</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MainPage;
