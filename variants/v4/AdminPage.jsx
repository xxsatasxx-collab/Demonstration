import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, LayoutGrid, List } from 'lucide-react';
import { useAdminPanel, STATUSES, formatDate } from '../hooks/useAdminPanel';
import AdminToast from '../components/AdminToast';
import StatusBadge from '../components/StatusBadge';

const AdminPanel = ({ onLogout }) => {
  const p = useAdminPanel();

  return (
    <div className="admin-page admin-v4">
      <aside className="admin-v4-nav">
        <h2>Admin</h2>
        <nav>
          <button type="button" className="active"><LayoutGrid size={16} /> Заявки</button>
          <button type="button"><List size={16} /> Отчёт</button>
        </nav>
        <div className="admin-v4-stat">
          <div style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}><b>{p.stats.total}</b><span>Всего</span></div>
          <div style={{ background: 'linear-gradient(135deg,#8b5cf6,#ec4899)' }}><b>{p.stats.new}</b><span>Новые</span></div>
        </div>
        <button type="button" className="btn-logout admin-v4-out" onClick={onLogout}><LogOut size={14} /> Выйти</button>
      </aside>
      <main className="admin-v4-main">
        <header className="admin-v4-bar">
          <h1>Заявки · градиент-панель</h1>
          <select value={p.filters.status} onChange={(e) => p.setFilters((f) => ({ ...f, status: e.target.value, page: 1 }))}>
            <option value="">Все статусы</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </header>
        {p.loading ? <div className="spinner" /> : (
          <ul className="admin-v4-rows">
            {p.bookings.map((b) => (
              <li key={b.id}>
                <span className="v4-id">#{b.id}</span>
                <div className="v4-info">
                  <strong>{b.full_name}</strong>
                  <small>{b.venue} · {formatDate(b.banquet_date)}</small>
                </div>
                <StatusBadge status={b.status} />
                <select className="status-select" value={b.status} onChange={(e) => p.handleStatusChange(b.id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </li>
            ))}
          </ul>
        )}
      </main>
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
