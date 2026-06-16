import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Briefcase, Filter } from 'lucide-react';
import { useAdminPanel, STATUSES, formatDate } from '../hooks/useAdminPanel';
import AdminToast from '../components/AdminToast';
import StatusBadge from '../components/StatusBadge';

const AdminPanel = ({ onLogout }) => {
  const p = useAdminPanel();

  return (
    <div className="admin-page admin-v2">
      <header className="admin-v2-top">
        <div><Briefcase size={24} /><h1>Корпоративный центр заявок</h1></div>
        <button type="button" className="btn-logout" onClick={onLogout}><LogOut size={14} /> Выйти</button>
      </header>
      <div className="admin-v2-body">
        <aside className="admin-v2-side">
          <h3><Filter size={16} /> Фильтры</h3>
          <label>Статус</label>
          <select value={p.filters.status} onChange={(e) => p.setFilters((f) => ({ ...f, status: e.target.value, page: 1 }))}>
            <option value="">Все</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="admin-v2-metrics">
            <div><span>{p.stats.total}</span> всего</div>
            <div><span>{p.stats.new}</span> новых</div>
          </div>
        </aside>
        <main className="admin-v2-main">
          {p.loading ? <div className="spinner" /> : (
            <div className="admin-v2-cards">
              {p.bookings.map((b) => (
                <article className="corp-card" key={b.id}>
                  <div className="corp-card-head">
                    <strong>Заявка #{b.id}</strong>
                    <StatusBadge status={b.status} />
                  </div>
                  <p><b>{b.full_name}</b> · {b.venue}</p>
                  <p className="corp-meta">{formatDate(b.banquet_date)} · {b.payment_method}</p>
                  <select className="status-select" value={b.status} onChange={(e) => p.handleStatusChange(b.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </article>
              ))}
            </div>
          )}
        </main>
      </div>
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
