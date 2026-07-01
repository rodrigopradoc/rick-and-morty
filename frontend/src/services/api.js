const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

async function handleResponse(response) {
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `Error ${response.status}`);
  }
  return response.json();
}

export async function fetchCharacters({ name = '', page = 1, signal } = {}) {
  const params = new URLSearchParams({ page: String(page) });
  if (name.trim()) params.set('name', name.trim());

  const response = await fetch(
    `${API_BASE_URL}/characters?${params.toString()}`,
    { signal },
  );
  return handleResponse(response);
}

export async function fetchCharacterById(id, signal) {
  const response = await fetch(`${API_BASE_URL}/characters/${id}`, { signal });
  return handleResponse(response);
}
