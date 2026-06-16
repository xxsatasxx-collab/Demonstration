import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Shield } from 'lucide-react';
import api from '../api/axios';

const STATUSES = ['Новая', 'Мероприятие назначено', 'Мероприятие завершено'];

/**
 * ВАРИАНТ 5 — Панель администратора
 * TODO (Модуль 1, п.5 + Модуль 2, п.5):
 *  - Вход: Admin26 / Demo20 (через /login)
 *  - GET /api/admin/bookings — фильтр, сортировка, пагинация (limit=10)
 *  - PATCH /api/admin/bookings/:id { status }
 *  - Toast-уведомления при смене статуса
 *  - Таблица: пользователь, контакты, помещение, дата, оплата, статус
 */
const Dashboard = () => {
  const [isAuth, setIsAuth] = useState(() => !!localStorage.getItem('adminToken'));
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuth) {
      navigate('/login', { replace: true });
    }
  }, [isAuth, navigate]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      // TODO: api.get('/admin/bookings', { headers, params })
      setBookings([]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (isAuth) fetchBookings(); }, [isAuth]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login', { replace: true });
  };

  const handleStatusChange = async (id, newStatus) => {
    // TODO: api.patch(`/admin/bookings/${id}`, { status: newStatus })
    fetchBookings();
  };

  if (!isAuth) return null;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Shield size={22} /> Панель администратора
        </h1>
        <button className="btn-logout" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <LogOut size={14} /> Выйти
        </button>
      </div>

      <div className="admin-content">
        {/* TODO: фильтры по статусу, сортировка, пагинация */}
        {loading ? (
          <div className="spinner" />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>№</th>
                  <th>Пользователь</th>
                  <th>Помещение</th>
                  <th>Дата</th>
                  <th>Статус</th>
                  <th>Действие</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: 30 }}>
                      Заявок не найдено — реализуйте загрузку данных
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b.id}>
                      <td>#{b.id}</td>
                      <td>{b.full_name}</td>
                      <td>{b.venue}</td>
                      <td>{b.banquet_date}</td>
                      <td>{b.status}</td>
                      <td>
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.id, e.target.value)}
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

