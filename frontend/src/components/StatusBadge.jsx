const StatusBadge = ({ status }) => {
  const cls =
    status === 'Новая' ? 'booking-status status-new' :
    status === 'Мероприятие назначено' ? 'booking-status status-assigned' :
    'booking-status status-done';
  return <span className={cls}>{status}</span>;
};

export default StatusBadge;
