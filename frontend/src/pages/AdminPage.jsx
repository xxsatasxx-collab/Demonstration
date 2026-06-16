import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Shield, ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminPanel, STATUSES, SORT_OPTIONS, formatDate } from '../hooks/useAdminPanel';
import AdminToast from '../components/AdminToast';
import StatusBadge from '../components/StatusBadge';

const SortIcon = ({ field, current, order }) => {
  if (current !== field) return <ArrowUpDown size={12} className="sort-icon" />;
  return order === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />;
};

const AdminPanel = ({ onLogout }) => {
  const p = useAdminPanel();

  return (
    <div className="admin-page admin-v1">
      <header className="admin-header">
        <h1><Shield size={22} /> Официальная панель управления</h1>
        <button type="button" className="btn-logout" onClick={onLogout}><LogOut size={14} /> Выйти</button>
      </header>
      <div className="admin-content">
        <div className="stats-row">
          {['Всего', 'Новых', 'Назначено', 'Завершено'].map((label, i) => (
            <div className="stat-card" key={label}>
              <div className="stat-val">{[p.stats.total, p.stats.new, p.stats.assigned, p.stats.done][i]}</div>
              <div className="stat-name">{label}</div>
            </div>
          ))}
        </div>
        <div className="admin-filters">
          <select value={p.filters.status} onChange={(e) => p.setFilters((f) => ({ ...f, status: e.target.value, page: 1 }))}>
            <option value="">Все статусы</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={p.filters.sort} onChange={(e) => p.setFilters((f) => ({ ...f, sort: e.target.value, page: 1 }))}>
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button type="button" className="btn-reset-filter" onClick={p.resetFilters}>Сбросить</button>
        </div>
        {p.loading ? <div className="spinner" /> : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th onClick={() => p.handleSort('id')}>№ <SortIcon field="id" current={p.filters.sort} order={p.filters.order} /></th>
                  <th>Пользователь</th>
                  <th>Помещение</th>
                  <th onClick={() => p.handleSort('banquet_date')}>Дата <SortIcon field="banquet_date" current={p.filters.sort} order={p.filters.order} /></th>
                  <th onClick={() => p.handleSort('status')}>Статус <SortIcon field="status" current={p.filters.sort} order={p.filters.order} /></th>
                  <th>Действие</th>
                </tr>
              </thead>
              <tbody>
                {p.bookings.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24 }}>Нет заявок</td></tr>
                ) : p.bookings.map((b) => (
                  <tr key={b.id}>
                    <td>#{b.id}</td>
                    <td><strong>{b.full_name}</strong><br /><small>@{b.login}</small></td>
                    <td>{b.venue}</td>
                    <td>{formatDate(b.banquet_date)}</td>
                    <td><StatusBadge status={b.status} /></td>
                    <td>
                      <select className="status-select" value={b.status} onChange={(e) => p.handleStatusChange(b.id, e.target.value)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {p.totalPages > 1 && (
          <div className="pagination">
            <button type="button" className="page-btn" disabled={p.filters.page <= 1} onClick={() => p.setFilters((f) => ({ ...f, page: f.page - 1 }))}><ChevronLeft size={16} /></button>
            <span className="pagination-info">Стр. {p.filters.page} / {p.totalPages}</span>
            <button type="button" className="page-btn" disabled={p.filters.page >= p.totalPages} onClick={() => p.setFilters((f) => ({ ...f, page: f.page + 1 }))}><ChevronRight size={16} /></button>
          </div>
        )}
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
