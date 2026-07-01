const axios = require('axios');

const API_BASE_URL = process.env.RICK_AND_MORTY_API_URL || 'https://rickandmortyapi.com/api';
const CACHE_TTL_MS = 2 * 60 * 1000; // 2 minutos

const cache = new Map();

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

async function getCharacters({ name = '', page = 1 } = {}) {
  const cacheKey = `characters:${name.trim().toLowerCase()}:${page}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const params = { page };
    if (name.trim()) params.name = name.trim();

    const { data } = await axios.get(`${API_BASE_URL}/character`, { params });

    const result = {
      results: data.results,
      info: {
        count: data.info.count,
        pages: data.info.pages,
        next: data.info.next,
        prev: data.info.prev,
      },
    };

    setCached(cacheKey, result);
    return result;
  } catch (err) {
    // La API externa devuelve 404 cuando la búsqueda por nombre no tiene resultados.
    // Lo traducimos a lista vacía — no es un error del servidor.
    if (err.response?.status === 404) {
      const empty = {
        results: [],
        info: { count: 0, pages: 0, next: null, prev: null },
      };
      setCached(cacheKey, empty);
      return empty;
    }
    throw err;
  }
}

async function getCharacterById(id) {
  const cacheKey = `character:${id}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const { data } = await axios.get(`${API_BASE_URL}/character/${id}`);
    setCached(cacheKey, data);
    return data;
  } catch (err) {
    if (err.response?.status === 404) {
      const notFound = new Error(`Character with id ${id} not found`);
      notFound.statusCode = 404;
      throw notFound;
    }
    throw err;
  }
}

module.exports = { getCharacters, getCharacterById };
