import { useState, useEffect } from 'react';
import { fetchCharacterById } from '../../services/api.js';
import StatusMessage from '../StatusMessage/StatusMessage.jsx';
import styles from './CharacterDetail.module.css';

const STATUS_CLASS = {
  Alive: styles.alive,
  Dead: styles.dead,
  unknown: styles.unknown,
};

function InfoRow({ label, value }) {
  return (
    <div className={styles.infoRow}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}

function CharacterDetail({ id, onBack }) {
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const controller = new AbortController();

    async function loadCharacter() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchCharacterById(id, controller.signal);
        setCharacter(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCharacter();
    return () => controller.abort();
  }, [id]);

  return (
    <div className={styles.page}>
      <button className={styles.backButton} onClick={onBack} aria-label="Volver al listado">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Volver al listado
      </button>

      {isLoading && <StatusMessage type="loading" message="Cargando personaje..." />}
      {error && <StatusMessage type="error" message={`No se pudo cargar el personaje: ${error}`} />}

      {character && !isLoading && (
        <div className={styles.card}>
          <div className={styles.imageSection}>
            <img
              className={styles.image}
              src={character.image}
              alt={character.name}
            />
          </div>

          <div className={styles.infoSection}>
            <div className={styles.header}>
              <h1 className={styles.name}>{character.name}</h1>
              <span className={`${styles.statusBadge} ${STATUS_CLASS[character.status] || styles.unknown}`}>
                <span className={styles.statusDot} aria-hidden="true" />
                {character.status}
              </span>
            </div>

            <div className={styles.infoGrid}>
              <InfoRow label="Especie" value={character.species} />
              <InfoRow label="Género" value={character.gender} />
              <InfoRow label="Origen" value={character.origin?.name || '—'} />
              <InfoRow label="Ubicación actual" value={character.location?.name || '—'} />
              <InfoRow
                label="Episodios"
                value={
                  <span className={styles.episodeCount}>
                    {character.episode?.length ?? 0}
                  </span>
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CharacterDetail;
