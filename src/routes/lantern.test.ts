import request from 'supertest';
import app from '../app';

describe('GET /lantern', () => {
  it('returns 200 with text/html content containing "Acme Portal Lantern"', async () => {
    const response = await request(app).get('/lantern');
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/text\/html/);
    expect(response.text).toContain('Acme Portal Lantern');
  });
});
