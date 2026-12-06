const { test } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const session = require('express-session');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../server/app');
const { User } = require('../server/models');

test('member and administrator flows persist in MongoDB', { timeout: 120000 }, async () => {
  const database = await MongoMemoryServer.create();
  try {
    await mongoose.connect(database.getUri());
    const app = createApp({ sessionSecret: 'a'.repeat(40), sessionStore: new session.MemoryStore() });
    const visitor = request.agent(app);
    const admin = request.agent(app);

    assert.equal((await visitor.get('/')).status, 200);
    assert.equal((await visitor.get('/api/me')).body.user, null);
    assert.equal((await visitor.post('/api/auth/signup').send({ name: 'A', email: 'bad', password: 'short' })).status, 400);
    assert.equal((await visitor.post('/api/auth/signup').send({ name: 'Member One', email: 'member@example.com', password: 'memberpass123' })).status, 201);
    assert.equal((await admin.post('/api/auth/signup').send({ name: 'Admin One', email: 'admin@example.com', password: 'adminpass123' })).status, 201);
    await User.updateOne({ email: 'admin@example.com' }, { role: 'admin' });

    const postData = { title: 'A better swim rhythm', excerpt: 'Take your time and practice steadily.', body: 'Practice a gentle kick and a repeatable breathing pattern in a supervised pool.' };
    assert.equal((await visitor.post('/api/posts').send(postData)).status, 403);
    assert.equal((await admin.post('/api/posts').send(postData)).status, 201);
    assert.equal((await visitor.get('/api/posts')).body.posts.length, 1);

    const eventData = { title: 'Demo Spring Swim Meet', date: '2027-05-01', location: 'Demo Pool', level: 'Beginner', description: 'A practice event for newer swimmers.', capacity: 20 };
    assert.equal((await visitor.post('/api/events').send(eventData)).status, 403);
    const created = await admin.post('/api/events').send(eventData);
    assert.equal(created.status, 201);
    const eventId = created.body.event._id;
    assert.equal((await visitor.get('/api/events')).body.events.length, 1);

    const registration = { eventId, firstName: 'Sam', lastName: 'Lee', age: 12, level: 'Beginner', interest: 'Tournament', startDate: '05/01/2027', email: 'parent@example.com', phone: '555-123-4567', waiver: true };
    assert.equal((await visitor.post('/api/registrations').send({ ...registration, age: 2 })).status, 400);
    assert.equal((await visitor.post('/api/registrations').send(registration)).status, 201);
    assert.equal((await visitor.post('/api/registrations').send(registration)).status, 409);
    const mine = await visitor.get('/api/registrations/mine');
    assert.equal(mine.status, 200);
    assert.equal(mine.body.registrations[0].event.title, eventData.title);
    assert.equal((await admin.delete(`/api/events/${eventId}`)).status, 409);

    assert.equal((await visitor.post('/api/auth/logout')).status, 200);
    assert.equal((await visitor.get('/api/registrations/mine')).status, 401);
    assert.equal((await visitor.post('/api/auth/login').send({ email: 'member@example.com', password: 'wrong' })).status, 401);
    assert.equal((await visitor.post('/api/auth/login').send({ email: 'member@example.com', password: 'memberpass123' })).status, 200);
  } finally {
    await mongoose.disconnect();
    await database.stop();
  }
});
