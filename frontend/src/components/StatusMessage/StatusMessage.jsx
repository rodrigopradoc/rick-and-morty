import styles from './StatusMessage.module.css';

const ICONS = {
  loading: (
    <span className={styles.spinner} aria-hidden="true" />
  ),
  empty: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  ),
  error: (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
};

function StatusMessage({ type, message }) {
  return (
    <div className={`${styles.container} ${styles[type]}`} role={type === 'error' ? 'alert' : 'status'}>
      {ICONS[type]}
      <p className={styles.message}>{message}</p>
    </div>
  );
}

export default StatusMessage;
