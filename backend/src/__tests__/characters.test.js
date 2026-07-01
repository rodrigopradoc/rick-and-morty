const request = require('supertest');

jest.mock('../services/rickAndMortyService');
const { getCharacters, getCharacterById } = require('../services/rickAndMortyService');

const app = require('../app');

describe('GET /characters', () => {
  it('returns paginated results on success', async () => {
    getCharacters.mockResolvedValue({
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive' }],
      info: { count: 1, pages: 1, next: null, prev: null },
    });

    const res = await request(app).get('/characters?name=rick&page=1');
    expect(res.status).toBe(200);
    expect(res.body.results).toHaveLength(1);
    expect(res.body.info.pages).toBe(1);
  });

  it('returns 400 for a non-numeric page', async () => {
    const res = await request(app).get('/characters?page=abc');
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 for page=0', async () => {
    const res = await request(app).get('/characters?page=0');
    expect(res.status).toBe(400);
  });

  it('returns empty list when upstream 404 (no matches)', async () => {
    getCharacters.mockResolvedValue({
      results: [],
      info: { count: 0, pages: 0, next: null, prev: null },
    });

    const res = await request(app).get('/characters?name=xyznonexistent');
    expect(res.status).toBe(200);
    expect(res.body.results).toHaveLength(0);
  });

  it('returns 500 on unexpected upstream error', async () => {
    getCharacters.mockRejectedValue(new Error('Network error'));

    const res = await request(app).get('/characters');
    expect(res.status).toBe(500);
    expect(res.body.error).toBe('Internal server error. Please try again later.');
  });
});

describe('GET /characters/:id', () => {
  it('returns character detail on success', async () => {
    getCharacterById.mockResolvedValue({ id: 1, name: 'Rick Sanchez' });

    const res = await request(app).get('/characters/1');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Rick Sanchez');
  });

  it('returns 404 when character does not exist', async () => {
    const err = new Error('Character with id 99999 not found');
    err.statusCode = 404;
    getCharacterById.mockRejectedValue(err);

    const res = await request(app).get('/characters/99999');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 for a non-numeric id', async () => {
    const res = await request(app).get('/characters/notanid');
    expect(res.status).toBe(400);
  });
});
