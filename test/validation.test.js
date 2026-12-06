const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateSignup, validatePost, validateEvent, validateRegistration } = require('../server/validation');

test('signup normalizes email and rejects weak credentials', () => {
  assert.equal(validateSignup({ name: 'Zixuan', email: ' Z@Example.com ', password: 'abcdefgh' }).data.email, 'z@example.com');
  assert.ok(validateSignup({ name: 'Z', email: 'bad', password: 'short' }).errors.length >= 2);
});

test('blog posts need useful title, summary, and body', () => {
  assert.equal(validatePost({ title: 'Swim safely', excerpt: 'A practical tip for new swimmers', body: 'Practice in a supervised pool and build comfort gradually.' }).errors.length, 0);
  assert.ok(validatePost({ title: 'Hi', excerpt: '', body: '' }).errors.length >= 3);
});

test('events enforce date, level, and capacity rules', () => {
  const data = { title: 'Spring Skills Meet', date: '2027-05-01', location: 'Demo Pool', level: 'Beginner', description: 'A practice event for new swimmers.', capacity: 20 };
  assert.deepEqual(validateEvent(data).errors, []);
  assert.ok(validateEvent({ ...data, level: 'Expert', capacity: -1 }).errors.length >= 2);
});

test('registration rejects impossible dates and missing notice', () => {
  const data = { firstName: 'Sam', lastName: 'Lee', age: 12, level: 'Beginner', interest: 'Tournament', startDate: '02/29/2027', email: 'sam@example.com', phone: '555-123-4567', eventId: '507f1f77bcf86cd799439011', waiver: true };
  assert.ok(validateRegistration(data).errors.some((error) => error.includes('date')));
  assert.deepEqual(validateRegistration({ ...data, startDate: '02/28/2027' }).errors, []);
  assert.ok(validateRegistration({ ...data, startDate: '02/28/2027', waiver: false }).errors.some((error) => error.includes('Acknowledge')));
});
