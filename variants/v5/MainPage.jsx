import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, Film, CalendarCheck, CreditCard, QrCode, Landmark } from 'lucide-react';
import HomeSlider from '../components/HomeSlider';
import Footer from '../components/Footer';

const TABS = [
  { id: 'aud', name: 'Аудитория', img: '/collage5.jpeg', desc: 'Пленарный зал.', icon: Building2 },
  { id: 'cow', name: 'Коворкинг', img: '/1686219637_en-idei-club-p-t.jpg', desc: 'Секции и воркшопы.', icon: Users },
  { id: 'cin', name: 'Кинозал', img: '/1686676944_elles-top-p-letnyaya-ploshcha.jpg', desc: 'Медиа и показы.', icon: Film },
];

const MainPage = () => {
  const [tab, setTab] = useState('aud');
  const isLoggedIn = !!localStorage.getItem('token');
  const active = TABS.find((t) => t.id === tab) || TABS[0];
  const Icon = active.icon;

  return (
    <div className="main-page layout-v5">
      <nav className="main-nav">
        <Link to="/" className="main-nav-logo"><img src="/logo (2).png" alt="" /><span>Конференции.РФ</span></Link>
        <div className="main-nav-links">
          {isLoggedIn ? <Link to="/cabinet" className="btn-nav btn-nav-fill"><LayoutDashboard size={16} /> Кабинет</Link> : (
            <><Link to="/login" className="btn-nav btn-nav-outline">Войти</Link><Link to="/register" className="btn-nav btn-nav-fill">Регистрация</Link></>
          )}
        </div>
      </nav>
      <section className="bento-hero">
        <div className="bento-slider"><HomeSlider /></div>
        <div className="bento-side">
          <h1>Конференции без лишних шагов</h1>
          <p>Три площадки · онлайн-заявка · статус в кабинете</p>
          <Link to="/register" className="hero-cta bento-cta"><CalendarCheck size={20} /> Забронировать</Link>
          <ul className="pay-chips">
            <li><QrCode size={14} /> QR</li>
            <li><CreditCard size={14} /> МИР</li>
            <li><Landmark size={14} /> Офис</li>
          </ul>
        </div>
      </section>
      <section className="tabs-section">
        <div className="tab-bar">
          {TABS.map((t) => (
            <button key={t.id} type="button" className={`tab-btn${tab === t.id ? ' active' : ''}`} onClick={() => setTab(t.id)}>
              {t.name}
            </button>
          ))}
        </div>
        <article className="tab-panel">
          <img src={active.img} alt={active.name} />
          <div>
            <h3><Icon size={20} /> {active.name}</h3>
            <p>{active.desc}</p>
          </div>
        </article>
      </section>
      <Footer />
    </div>
  );
};

export default MainPage;
