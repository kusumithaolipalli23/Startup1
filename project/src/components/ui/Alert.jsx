export default function Alert({ type = 'info', message, onClose }) {
  if (!message) return null;
  const icons = { error: 'bi-x-circle-fill', success: 'bi-check-circle-fill', info: 'bi-info-circle-fill', warning: 'bi-exclamation-triangle-fill' };
  return (
    <div className={`alert-custom alert-${type}`} role="alert">
      <i className={`bi ${icons[type]}`} style={{ flexShrink: 0 }} />
      <span style={{ flex: 1 }}>{message}</span>
      {onClose && (
        <button onClick={onClose} className="btn-ghost" style={{ padding: '0 0.25rem', marginLeft: 'auto' }}>
          <i className="bi bi-x" />
        </button>
      )}
    </div>
  );
}
