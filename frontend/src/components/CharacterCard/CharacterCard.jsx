import styles from './CharacterCard.module.css';

const STATUS_CLASS = {
  Alive: styles.alive,
  Dead: styles.dead,
  unknown: styles.unknown,
};

function CharacterCard({ character, onSelect }) {
  const statusClass = STATUS_CLASS[character.status] || styles.unknown;

  return (
    <article
      className={styles.card}
      onClick={() => onSelect(character.id)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(character.id)}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalle de ${character.name}`}
    >
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src={character.image}
          alt={character.name}
          loading="lazy"
        />
      </div>
      <div className={styles.info}>
        <span className={`${styles.statusBadge} ${statusClass}`}>
          <span className={styles.statusDot} aria-hidden="true" />
          {character.status}
        </span>
        <h2 className={styles.name}>{character.name}</h2>
        <p className={styles.species}>{character.species}</p>
      </div>
    </article>
  );
}

export default CharacterCard;
