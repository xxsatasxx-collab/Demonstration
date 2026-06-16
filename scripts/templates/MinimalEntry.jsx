import React from 'react';
import { Link } from 'react-router-dom';

const MinimalEntry = ({ moduleName, to, buttonText }) => (
  <div className="auth-page">
    <div className="auth-logo-wrap">
      <img src="/logo (2).png" alt="Логотип" />
      <div className="auth-title">Конференции.РФ</div>
      <div className="auth-subtitle">Демоэкзамен · {moduleName}</div>
    </div>
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <p style={{ marginBottom: 20, color: 'var(--muted)', fontSize: 14 }}>
        В этом архиве только ваш модуль. Откройте страницу задания:
      </p>
      <Link to={to} className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '12px 28px' }}>
        {buttonText}
      </Link>
    </div>
  </div>
);

export default MinimalEntry;
