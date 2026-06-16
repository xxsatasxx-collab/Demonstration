import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../shared/Header';
import Footer from '../../shared/Footer';
import api from '../api/axios';

const VENUES = ['Аудитория', 'Коворкинг', 'Кинозал'];

const PAYMENT_METHODS = [
  'Предоплата по QR-коду',
  'Оплата картой МИР',
  'Постоплата в офисе организации',
];

/**
 * ВАРИАНТ 4 — Оформление заявки
 * TODO (Модуль 1, п.4 + Модуль 2, п.4):
 *  - Выпадающие списки для помещения и способа оплаты
 *  - Дата в формате ДД.ММ.ГГГГ (маска ввода)
 *  - Валидация всех полей, дата не в прошлом
 *  - POST /api/bookings { venue, banquetDate: 'YYYY-MM-DD', paymentMethod }
 *  - Редирект на /cabinet после успеха
 */
const CreateBooking = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ venue: '', banquetDate: '', paymentMethod: '' });
  const [errors, setErrors] = useState({});
  const [serverErr, setServerErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: validate() + api.post('/bookings', ...)
    setLoading(true);
    try {
      navigate('/cabinet');
    } catch (err) {
      setServerErr(err.response?.data?.error || 'Ошибка отправки заявки');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="booking-page">
        <Header />

        <div className="booking-content">
          <h1 style={{ marginBottom: 20 }}>Новая заявка</h1>

          <div className="booking-form-card">
            <h2 style={{ marginBottom: 20 }}>Оформление бронирования</h2>

            {serverErr && <div className="auth-alert">{serverErr}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="venue">Помещение *</label>
                <select id="venue" name="venue" value={form.venue} onChange={handleChange}>
                  <option value="">— Выберите помещение —</option>
                  {VENUES.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
                {errors.venue && <span className="field-error">{errors.venue}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="banquetDate">Дата начала конференции *</label>
                <input
                  id="banquetDate"
                  name="banquetDate"
                  type="text"
                  placeholder="ДД.ММ.ГГГГ"
                  value={form.banquetDate}
                  onChange={handleChange}
                />
                {errors.banquetDate && <span className="field-error">{errors.banquetDate}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="paymentMethod">Способ оплаты *</label>
                <select id="paymentMethod" name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                  <option value="">— Выберите способ оплаты —</option>
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
                {errors.paymentMethod && <span className="field-error">{errors.paymentMethod}</span>}
              </div>

              <button className="btn-primary" type="submit" disabled={loading}>
                {loading ? 'Отправка заявки...' : 'Отправить заявку'}
              </button>
            </form>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default CreateBooking;

