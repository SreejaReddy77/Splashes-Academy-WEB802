require('dotenv').config();
const mongoose = require('mongoose');
const { createApp } = require('./app');

async function main() {
  const mongoUrl = process.env.MONGO_URI;
  if (!mongoUrl) throw new Error('Set MONGO_URI before starting the server.');
  await mongoose.connect(mongoUrl);
  const app = createApp();
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log(`Splashes running at http://localhost:${port}`));
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
