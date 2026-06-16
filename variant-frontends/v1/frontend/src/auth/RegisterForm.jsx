import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

/**
 * ВАРИАНТ 1 — Страница регистрации
 * TODO (Модуль 1, п.1 + Модуль 2, п.1):
 *  - Валидация: логин (латиница+цифры, min 6), пароль (min 8), ФИО, телефон, email
 *  - POST /api/auth/register при успешной проверке
 *  - Подсказки об ошибках рядом с полями
 *  - Редирект на /login после успеха
 */
const validate = (form) => {
  const errors = {};
  // TODO: реализовать валидацию полей
  return errors;
};

const RegisterForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ login: '', password: '', fullName: '', phone: '', email: '' });
  const [errors, setErrors] = useState({});
  const [serverErr, setServerErr] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validate(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      // TODO: отправить form на api.post('/auth/register', form)
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setServerErr(err.response?.data?.error || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="auth-page">
        <div className="auth-logo-wrap">
          <img src="/logo (2).png" alt="Логотип" />
          <div className="auth-title">Конференции.РФ</div>
          <div className="auth-subtitle">Создание аккаунта</div>
        </div>

        <div className="auth-card">
          <h2 style={{ marginBottom: 20 }}>Регистрация</h2>

          {serverErr && <div className="auth-alert">{serverErr}</div>}
          {success && <div className="auth-success">Вы успешно зарегистрированы! Перенаправляем...</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login">Логин *</label>
              <input id="login" name="login" type="text" value={form.login} onChange={handleChange} />
              {errors.login && <span className="field-error">{errors.login}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Пароль *</label>
              <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fullName">ФИО *</label>
              <input id="fullName" name="fullName" type="text" value={form.fullName} onChange={handleChange} />
              {errors.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Телефон *</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail *</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <button className="btn-primary" type="submit" disabled={loading || success}>
              {loading ? 'Регистрация...' : 'Зарегистрироваться'}
            </button>
          </form>

          <p className="auth-link">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;

