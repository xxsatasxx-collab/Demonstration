import { useEffect } from 'react';

const AdminToast = ({ message, type, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="toast-container">
      <div className={`toast${type === 'error' ? ' error' : ''}`}>{message}</div>
    </div>
  );
};

export default AdminToast;
