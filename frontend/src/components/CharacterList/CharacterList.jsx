import CharacterCard from '../CharacterCard/CharacterCard.jsx';
import StatusMessage from '../StatusMessage/StatusMessage.jsx';
import styles from './CharacterList.module.css';

function CharacterList({ characters, isLoading, error, onCharacterSelect }) {
  if (isLoading) {
    return <StatusMessage type="loading" message="Cargando personajes..." />;
  }

  if (error) {
    return (
      <StatusMessage
        type="error"
        message={`Error al cargar los personajes: ${error}`}
      />
    );
  }

  if (characters.length === 0) {
    return (
      <StatusMessage
        type="empty"
        message="No se encontraron personajes con ese nombre. Intenta con otra búsqueda."
      />
    );
  }

  return (
    <section className={styles.grid} aria-label="Listado de personajes">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          onSelect={onCharacterSelect}
        />
      ))}
    </section>
  );
}

export default CharacterList;
