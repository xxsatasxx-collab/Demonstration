import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export const STATUSES = ['Новая', 'Мероприятие назначено', 'Мероприятие завершено'];

export const SORT_OPTIONS = [
  { value: 'created_at', label: 'Дата заявки' },
  { value: 'banquet_date', label: 'Дата конференции' },
  { value: 'venue', label: 'Помещение' },
  { value: 'status', label: 'Статус' },
  { value: 'id', label: 'Номер' },
];

export const PAGE_SIZE = 10;

export const formatDate = (str) => {
  if (!str) return '—';
  return new Date(str).toLocaleDateString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });
};

export function useAdminPanel() {
  const [bookings, setBookings] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    status: '', sort: 'created_at', order: 'desc', page: 1,
  });

  const showToast = (message, type = 'success') => setToast({ message, type });

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const adminToken = localStorage.getItem('adminToken');
      const { data } = await api.get('/admin/bookings', {
        headers: { Authorization: `Bearer ${adminToken}` },
        params: {
          status: filters.status,
          sort: filters.sort,
          order: filters.order,
          page: filters.page,
          limit: PAGE_SIZE,
        },
      });
      setBookings(data.bookings);
      setTotal(data.total);
    } catch (err) {
      showToast(err.response?.data?.error || 'Ошибка загрузки', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const adminToken = localStorage.getItem('adminToken');
      await api.patch(`/admin/bookings/${id}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      showToast(`Статус №${id}: «${newStatus}»`);
      fetchBookings();
    } catch (err) {
      showToast(err.response?.data?.error || 'Ошибка', 'error');
    }
  };

  const handleSort = (field) => {
    setFilters((prev) => ({
      ...prev,
      sort: field,
      order: prev.sort === field && prev.order === 'asc' ? 'desc' : 'asc',
      page: 1,
    }));
  };

  const resetFilters = () => setFilters({ status: '', sort: 'created_at', order: 'desc', page: 1 });

  const totalPages = Math.ceil(total / PAGE_SIZE);

  const stats = {
    total,
    new: bookings.filter((b) => b.status === 'Новая').length,
    assigned: bookings.filter((b) => b.status === 'Мероприятие назначено').length,
    done: bookings.filter((b) => b.status === 'Мероприятие завершено').length,
  };

  return {
    bookings, total, loading, toast, setToast, filters, setFilters,
    stats, handleStatusChange, handleSort, resetFilters, totalPages,
  };
}
