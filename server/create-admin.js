require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User } = require('./models');
const { validateSignup } = require('./validation');

async function main() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
  if (!MONGO_URI) throw new Error('Set MONGO_URI first.');
  const { errors, data } = validateSignup({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: ADMIN_NAME || 'Splashes Admin' });
  if (errors.length) throw new Error(errors.join(' '));
  await mongoose.connect(MONGO_URI);
  const passwordHash = await bcrypt.hash(data.password, 12);
  await User.findOneAndUpdate({ email: data.email }, { name: data.name, email: data.email, passwordHash, role: 'admin' }, { upsert: true, runValidators: true });
  console.log(`Administrator account ready: ${data.email}`);
  await mongoose.disconnect();
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
