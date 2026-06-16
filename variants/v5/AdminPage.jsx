import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Flame } from 'lucide-react';
import { useAdminPanel, STATUSES, formatDate } from '../hooks/useAdminPanel';
import AdminToast from '../components/AdminToast';

const columnTitle = { 'Новая': 'Новые', 'Мероприятие назначено': 'В работе', 'Мероприятие завершено': 'Готово' };

const AdminPanel = ({ onLogout }) => {
  const p = useAdminPanel();

  const byStatus = (status) => p.bookings.filter((b) => b.status === status);

  return (
    <div className="admin-page admin-v5">
      <header className="admin-v5-hero">
        <h1><Flame size={26} /> Kanban · Sunset Admin</h1>
        <button type="button" className="btn-logout" onClick={onLogout}><LogOut size={14} /> Выйти</button>
      </header>
      {p.loading ? <div className="spinner" /> : (
        <div className="admin-v5-board">
          {STATUSES.map((status) => (
            <div className="kanban-col" key={status}>
              <h3>{columnTitle[status]} <span>{byStatus(status).length}</span></h3>
              {byStatus(status).map((b) => (
                <article className="kanban-card" key={b.id}>
                  <strong>#{b.id} {b.venue}</strong>
                  <p>{b.full_name}</p>
                  <small>{formatDate(b.banquet_date)}</small>
                  <select className="status-select" value={b.status} onChange={(e) => p.handleStatusChange(b.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </article>
              ))}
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
