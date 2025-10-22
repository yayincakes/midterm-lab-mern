// backend/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  await User.create([
    { name: 'Alice Example', email: 'alice@example.com' },
    { name: 'Bob Example', email: 'bob@example.com' }
  ]);
  console.log('Seeded DB');
  mongoose.disconnect();
}

seed().catch(err => console.error(err));
