import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app, { server } from '../src/index.js';

describe('App Health', () => {
  it('should return 200 for health check', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  afterAll(() => {
    server.close();
  });
});
