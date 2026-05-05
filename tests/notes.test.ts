import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app, { server } from '../src/index.js';

describe('Note API', () => {
  it('should save a note successfully', async () => {
    const res = await request(app)
      .post('/notes')
      .send({ content: '# Hello World' });
    expect(res.status).toBe(201);
    expect(res.body.message).toBe('Note saved successfully');
  });

  it('should return 400 if content is missing', async () => {
    const res = await request(app)
      .post('/notes')
      .send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Content or file is required');
  });

  afterAll(() => {
    server.close();
  });
});
