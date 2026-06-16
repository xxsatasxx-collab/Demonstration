import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, Film, MapPin, Phone, CalendarCheck, ArrowRight } from 'lucide-react';
import HomeSlider from '../components/HomeSlider';
import Footer from '../components/Footer';

const VENUES = [
  { name: 'Аудитория', img: '/collage5.jpeg', tag: '200 мест', icon: Building2 },
  { name: 'Коворкинг', img: '/1686219637_en-idei-club-p-t.jpg', tag: 'Гибко', icon: Users },
  { name: 'Кинозал', img: '/1686676944_elles-top-p-letnyaya-ploshcha.jpg', tag: '4K', icon: Film },
];

const MainPage = () => {
  const isLoggedIn = !!localStorage.getItem('token');
  return (
    <div className="main-page layout-v2">
      <header className="split-topbar">
        <Link to="/" className="main-nav-logo"><img src="/logo (2).png" alt="" /><span>Конференции.РФ</span></Link>
        <div className="main-nav-links">
          {isLoggedIn ? <Link to="/cabinet" className="btn-nav btn-nav-fill"><LayoutDashboard size={16} /> Кабинет</Link> : (
            <><Link to="/login" className="btn-nav btn-nav-outline">Войти</Link><Link to="/register" className="btn-nav btn-nav-fill">Регистрация</Link></>
          )}
        </div>
      </header>
      <section className="split-hero">
        <div className="split-hero-media"><HomeSlider /></div>
        <div className="split-hero-copy">
          <p className="eyebrow">Корпоративный портал</p>
          <h1>Площадки для конференций под ключ</h1>
          <p className="lead">Аудитория, коворкинг и кинозал — бронирование онлайн с подтверждением администратора.</p>
          <Link to="/register" className="hero-cta hero-cta-inline"><CalendarCheck size={18} /> Оставить заявку <ArrowRight size={16} /></Link>
          <div className="split-contacts">
            <span><MapPin size={14} /> Москва, Ордынка 15</span>
            <span><Phone size={14} /> +7 (495) 123-45-67</span>
          </div>
        </div>
      </section>
      <section className="main-section">
        <div className="section-inner">
          <h2>Помещения — горизонтальная лента</h2>
          <div className="venues-rail">
            {VENUES.map((v) => {
              const Icon = v.icon;
              return (
                <article className="rail-card" key={v.name}>
                  <img src={v.img} alt={v.name} />
                  <div className="rail-card-body">
                    <span className="rail-tag">{v.tag}</span>
                    <h3><Icon size={15} /> {v.name}</h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MainPage;
