const LEVELS = ['Beginner', 'Intermediate', 'Competitive', 'Elite'];
const INTERESTS = ['Coaching Program', 'Tournament', 'Activity or Camp'];

const clean = (value) => typeof value === 'string' ? value.trim() : '';
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(value));

function validDate(value) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(clean(value));
  if (!match) return false;
  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function validateSignup(input = {}) {
  const name = clean(input.name);
  const email = clean(input.email).toLowerCase();
  const password = input.password;
  const errors = [];
  if (name.length < 2 || name.length > 80) errors.push('Name must be 2–80 characters.');
  if (!validEmail(email) || email.length > 254) errors.push('Enter a valid email address.');
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) errors.push('Password must be 8–128 characters.');
  return { errors, data: { name, email, password } };
}

function validatePost(input = {}) {
  const title = clean(input.title);
  const excerpt = clean(input.excerpt);
  const body = clean(input.body);
  const errors = [];
  if (title.length < 5 || title.length > 120) errors.push('Title must be 5–120 characters.');
  if (excerpt.length < 10 || excerpt.length > 240) errors.push('Summary must be 10–240 characters.');
  if (body.length < 30 || body.length > 10000) errors.push('Post must be 30–10000 characters.');
  return { errors, data: { title, excerpt, body } };
}

function validateEvent(input = {}) {
  const title = clean(input.title);
  const location = clean(input.location);
  const description = clean(input.description);
  const level = clean(input.level);
  const date = new Date(input.date);
  const capacity = Number(input.capacity);
  const errors = [];
  if (title.length < 5 || title.length > 120) errors.push('Event title must be 5–120 characters.');
  if (!Number.isFinite(date.getTime())) errors.push('Enter a valid event date.');
  if (location.length < 3 || location.length > 120) errors.push('Location must be 3–120 characters.');
  if (!LEVELS.includes(level)) errors.push('Choose a valid level.');
  if (description.length < 10 || description.length > 1000) errors.push('Description must be 10–1000 characters.');
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 500) errors.push('Capacity must be 1–500.');
  return { errors, data: { title, date, location, level, description, capacity } };
}

function validateRegistration(input = {}) {
  const firstName = clean(input.firstName);
  const lastName = clean(input.lastName);
  const age = Number(input.age);
  const level = clean(input.level);
  const interest = clean(input.interest);
  const startDate = clean(input.startDate);
  const email = clean(input.email).toLowerCase();
  const phone = clean(input.phone);
  const coupon = clean(input.coupon).toUpperCase();
  const eventId = clean(input.eventId);
  const errors = [];
  if (!firstName || firstName.length > 80 || !lastName || lastName.length > 80) errors.push('Enter the swimmer’s first and last name.');
  if (!Number.isInteger(age) || age < 4 || age > 99) errors.push('Age must be 4–99.');
  if (!LEVELS.includes(level)) errors.push('Choose a valid swim level.');
  if (!INTERESTS.includes(interest)) errors.push('Choose a valid interest.');
  if (!validDate(startDate)) errors.push('Choose a valid date in MM/DD/YYYY format.');
  if (!validEmail(email)) errors.push('Enter a valid contact email.');
  if (!/^[+()\d\s.-]{7,20}$/.test(phone)) errors.push('Enter a valid phone number.');
  if (coupon.length > 30) errors.push('Coupon code is too long.');
  if (!/^[a-f\d]{24}$/i.test(eventId)) errors.push('Choose an event.');
  if (input.waiver !== true) errors.push('Acknowledge the class project notice.');
  return { errors, data: { firstName, lastName, age, level, interest, startDate, email, phone, coupon, eventId } };
}

module.exports = { LEVELS, INTERESTS, validateSignup, validatePost, validateEvent, validateRegistration };
