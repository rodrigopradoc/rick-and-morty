import { useState, useEffect } from 'react';
import { fetchCharacters } from './services/api.js';
import useDebounce from './hooks/useDebounce.js';
import SearchBar from './components/SearchBar/SearchBar.jsx';
import CharacterList from './components/CharacterList/CharacterList.jsx';
import CharacterDetail from './components/CharacterDetail/CharacterDetail.jsx';
import Pagination from './components/Pagination/Pagination.jsx';
import styles from './App.module.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCharacterId, setSelectedCharacterId] = useState(null);

  const [characters, setCharacters] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedQuery = useDebounce(searchQuery, 300);

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const controller = new AbortController();

    async function loadCharacters() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchCharacters({
          name: debouncedQuery,
          page: currentPage,
          signal: controller.signal,
        });
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setCharacters([]);
        setTotalPages(0);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCharacters();
    return () => controller.abort();
  }, [debouncedQuery, currentPage]);

  if (selectedCharacterId !== null) {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <span className={styles.logo} aria-hidden="true">🧬</span>
            <h1 className={styles.title}>Rick &amp; Morty Explorer</h1>
          </div>
        </header>
        <main className={styles.main}>
          <CharacterDetail
            id={selectedCharacterId}
            onBack={() => setSelectedCharacterId(null)}
          />
        </main>
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo} aria-hidden="true">🧬</span>
          <h1 className={styles.title}>Rick &amp; Morty Explorer</h1>
          <p className={styles.subtitle}>Explora los personajes del universo Rick and Morty</p>
        </div>
      </header>

      <main className={styles.main}>
        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        <CharacterList
          characters={characters}
          isLoading={isLoading}
          error={error}
          onCharacterSelect={setSelectedCharacterId}
        />

        {!isLoading && !error && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </main>

      <footer className={styles.footer}>
        <p>
          Datos obtenidos de{' '}
          <span className={styles.footerLink}>rickandmortyapi.com</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
