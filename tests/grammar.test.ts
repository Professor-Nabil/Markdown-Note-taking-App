import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app, { server } from '../src/index.js';

describe('Note API - Grammar', () => {
  it('should return grammar suggestions', async () => {
    const res = await request(app)
      .post('/notes/check-grammar')
      .send({ content: 'This is a passive voice.' });
    
    expect(res.status).toBe(200);
    expect(res.body.suggestions).toBeInstanceOf(Array);
  });

  afterAll(() => {
    server.close();
  });
});
