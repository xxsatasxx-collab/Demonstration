import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Smile } from 'lucide-react';
import { useAdminPanel, STATUSES, formatDate } from '../hooks/useAdminPanel';
import AdminToast from '../components/AdminToast';
import StatusBadge from '../components/StatusBadge';

const AdminPanel = ({ onLogout }) => {
  const p = useAdminPanel();

  return (
    <div className="admin-page admin-v3">
      <header className="admin-v3-header">
        <h1><Smile size={28} /> Привет, админ!</h1>
        <p>Здесь все заявки — нажми кнопку, чтобы сменить статус</p>
        <button type="button" className="admin-v3-logout" onClick={onLogout}><LogOut size={16} /> Выйти</button>
      </header>
      <div className="admin-v3-chips">
        <button type="button" className={!p.filters.status ? 'on' : ''} onClick={() => p.setFilters((f) => ({ ...f, status: '', page: 1 }))}>Все ({p.stats.total})</button>
        {STATUSES.map((s) => (
          <button key={s} type="button" className={p.filters.status === s ? 'on' : ''} onClick={() => p.setFilters((f) => ({ ...f, status: s, page: 1 }))}>{s}</button>
        ))}
      </div>
      {p.loading ? <div className="spinner" /> : (
        <div className="admin-v3-list">
          {p.bookings.map((b) => (
            <div className="play-card" key={b.id}>
              <div className="play-num">#{b.id}</div>
              <div className="play-body">
                <strong>{b.full_name}</strong>
                <span>{b.venue} · {formatDate(b.banquet_date)}</span>
                <StatusBadge status={b.status} />
              </div>
              <div className="play-actions">
                {STATUSES.map((s) => (
                  <button key={s} type="button" className={b.status === s ? 'picked' : ''} onClick={() => p.handleStatusChange(b.id, s)}>{s.split(' ')[0]}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {p.toast && <AdminToast {...p.toast} onClose={() => p.setToast(null)} />}
    </div>
  );
};

const AdminPage = () => {
  const navigate = useNavigate();
  const [isAuth] = useState(() => !!localStorage.getItem('adminToken'));
  if (!isAuth) { navigate('/login', { replace: true }); return null; }
  return <AdminPanel onLogout={() => { localStorage.removeItem('adminToken'); navigate('/login', { replace: true }); }} />;
};

export default AdminPage;
