require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Application = require('../models/Application');

const validPayload = { company: 'Google', role: 'Frontend Intern', status: 'Applied' };

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);
});

beforeEach(async () => {
  await Application.deleteMany({});
});

afterAll(async () => {
  await Application.deleteMany({});
  await mongoose.connection.close();
});

describe('POST /api/applications', () => {
  it('creates an application', async () => {
    const res = await request(app).post('/api/applications').send(validPayload);
    expect(res.status).toBe(201);
    expect(res.body.company).toBe('Google');
    expect(await Application.countDocuments()).toBe(1);
  });

  it('rejects a missing company', async () => {
    const res = await request(app).post('/api/applications').send({ role: 'Dev' });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Company is required');
  });

  it('rejects an invalid status', async () => {
    const res = await request(app).post('/api/applications').send({ ...validPayload, status: 'Ghosted' });
    expect(res.status).toBe(400);
  });

  it('rejects an invalid job link', async () => {
    const res = await request(app).post('/api/applications').send({ ...validPayload, jobLink: 'abc' });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/applications', () => {
  it('lists and filters applications', async () => {
    await Application.create([
      { company: 'Google', role: 'Dev', status: 'Applied' },
      { company: 'Amazon', role: 'SDE', status: 'Interview' },
    ]);

    const all = await request(app).get('/api/applications');
    expect(all.body).toHaveLength(2);

    const filtered = await request(app).get('/api/applications?status=Interview');
    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].company).toBe('Amazon');

    const searched = await request(app).get('/api/applications?q=goog');
    expect(searched.body).toHaveLength(1);
  });

  it('returns stats', async () => {
    await Application.create([
      { company: 'A', role: 'x', status: 'Applied' },
      { company: 'B', role: 'y', status: 'Offer' },
    ]);
    const res = await request(app).get('/api/applications/stats');
    expect(res.body.total).toBe(2);
    expect(res.body.Applied).toBe(1);
    expect(res.body.Rejected).toBe(0);
  });
});

describe('PUT/DELETE /api/applications/:id', () => {
  it('updates an application', async () => {
    const created = await Application.create(validPayload);
    const res = await request(app).put(`/api/applications/${created._id}`).send({ status: 'Offer' });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('Offer');
  });

  it('deletes an application', async () => {
    const created = await Application.create(validPayload);
    const res = await request(app).delete(`/api/applications/${created._id}`);
    expect(res.status).toBe(200);
    expect(await Application.countDocuments()).toBe(0);
  });

  it('returns 400 for an invalid id', async () => {
    const res = await request(app).get('/api/applications/not-an-id');
    expect(res.status).toBe(400);
  });

  it('returns 404 for a missing application', async () => {
    const res = await request(app).get(`/api/applications/${new mongoose.Types.ObjectId()}`);
    expect(res.status).toBe(404);
  });
});