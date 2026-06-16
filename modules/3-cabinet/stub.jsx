import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Plus, Landmark } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Slider from '../components/Slider';
import api from '../api/axios';

/**
 * ВАРИАНТ 3 — Личный кабинет
 * TODO (Модуль 1, п.3 + Модуль 2, п.3):
 *  - GET /api/bookings — загрузка заявок пользователя
 *  - Карточки заявок: помещение, дата, оплата, статус
 *  - Отзыв только если статус ≠ «Новая» и отзыва ещё нет
 *  - POST /api/bookings/review { bookingId, reviewText }
 *  - Слайдер в боковой панели (компонент Slider уже есть)
 */
const CabinetPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchBookings = async () => {
    try {
      // TODO: const { data } = await api.get('/bookings');
      // setBookings(data);
      setBookings([]);
    } catch (err) {
      console.error('Ошибка загрузки заявок:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  return (
    <div className="app-wrapper">
      <div className="cabinet-page">
        <Header />

        <div className="cabinet-content">
          <h1 style={{ fontSize: 26, marginBottom: 4 }}>
            Добро пожаловать{user.fullName ? `, ${user.fullName.split(' ')[0]}` : ''}!
          </h1>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>
            Личный кабинет портала Конференции.РФ
          </p>

          <div className="cabinet-layout">
            <div className="cabinet-sidebar">
              <Slider />
              <Link to="/booking" className="btn-new-booking" style={{ marginTop: 16 }}>
                <Plus size={18} /> Создать заявку на конференцию
              </Link>
            </div>

            <div className="bookings-column">
              <h2 className="section-title">
                <ClipboardList size={20} /> Мои заявки
              </h2>

              {loading ? (
                <div className="spinner" />
              ) : bookings.length === 0 ? (
                <div className="empty-state">
                  <Landmark size={48} style={{ color: 'var(--golden)', margin: '0 auto 12px', display: 'block' }} />
                  <p>Заявок пока нет.<br />Создайте первую заявку на конференцию!</p>
                </div>
              ) : (
                <div className="bookings-grid">
                  {/* TODO: вывести карточки заявок и форму отзыва */}
                  {bookings.map((b) => (
                    <div className="booking-card" key={b.id}>
                      <p>{b.venue} — {b.status}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default CabinetPage;
