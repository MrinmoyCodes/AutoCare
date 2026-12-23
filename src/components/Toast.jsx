import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer({ toasts = [], onRemove }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'error'
            ? AlertCircle
            : Info;
        const iconColor =
          toast.type === 'success'
            ? '#16A34A'
            : toast.type === 'error'
            ? '#DC2626'
            : '#2563EB';

        return (
          <div key={toast.id} className={`toast toast--${toast.type || 'info'}`}>
            <Icon size={18} style={{ color: iconColor, flexShrink: 0, marginTop: 2 }} />
            <div className="toast__msg">{toast.message}</div>
            <button
              type="button"
              className="toast__close"
              onClick={() => onRemove(toast.id)}
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
