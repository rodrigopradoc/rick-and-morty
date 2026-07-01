import styles from './SearchBar.module.css';

function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <span className={styles.icon} aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          className={styles.input}
          type="search"
          placeholder="Buscar personaje... (ej: rick, morty, beth)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Buscar personajes"
          autoComplete="off"
          spellCheck="false"
        />
        {value && (
          <button
            className={styles.clear}
            onClick={() => onChange('')}
            aria-label="Limpiar búsqueda"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
