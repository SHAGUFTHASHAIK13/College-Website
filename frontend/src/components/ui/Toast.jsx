import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={20} color="#22c55e" />,
    error: <AlertCircle size={20} color="#ef4444" />,
    info: <Info size={20} color="var(--primary)" />,
  };

  return (
    <div className="toast-container">
      <div className={`toast toast-${toast.type || 'info'}`}>
        {icons[toast.type] || icons.info}
        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{toast.message}</span>
        <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-muted)' }}>
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
