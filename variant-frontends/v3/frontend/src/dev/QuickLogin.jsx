import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

/* Минимальный вход только для теста защищённых страниц (не ваш экзаменационный модуль) */
const QuickLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ login: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      if (data.user.role === 'admin') localStorage.setItem('adminToken', data.token);
      navigate(-1);
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка входа');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Быстрый вход (для теста)</h2>
        {error && <div className="auth-alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логин</label>
            <input name="login" value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input name="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button className="btn-primary" type="submit">Войти</button>
        </form>
      </div>
    </div>
  );
};

export default QuickLogin;
