import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app, { server } from '../src/index.js';

describe('Note API - Render', () => {
  it('should render a note as HTML', async () => {
    // First save a note
    const saveRes = await request(app)
      .post('/notes')
      .send({ content: '# Hello World' });
    
    const { id } = saveRes.body;

    // Then render it
    const res = await request(app).get(`/notes/${id}/render`);
    expect(res.status).toBe(200);
    expect(res.text).toContain('<h1>Hello World</h1>');
  });

  it('should return 404 for non-existent note', async () => {
    const res = await request(app).get('/notes/non-existent/render');
    expect(res.status).toBe(404);
  });

  afterAll(() => {
    server.close();
  });
});
