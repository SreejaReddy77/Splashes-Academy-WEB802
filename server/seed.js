require('dotenv').config();
const mongoose = require('mongoose');
const { User, Post, Event } = require('./models');

async function main() {
  if (!process.env.MONGO_URI) throw new Error('Set MONGO_URI first.');
  await mongoose.connect(process.env.MONGO_URI);
  const admin = await User.findOne({ role: 'admin' });
  if (!admin) throw new Error('Create an administrator account before seeding posts.');
  const events = [
    { title: 'Beginner Skills Meet', date: '2027-03-13', location: 'Demo Aquatic Center', level: 'Beginner', description: 'A class-project practice meet for newer swimmers.', capacity: 30 },
    { title: 'Community Swim Day', date: '2027-04-17', location: 'Demo Community Pool', level: 'Intermediate', description: 'A class-project activity day with guided swim sessions.', capacity: 40 },
    { title: 'Spring Invitational', date: '2027-05-08', location: 'Demo Competition Pool', level: 'Competitive', description: 'A class-project meet for experienced swimmers.', capacity: 25 }
  ];
  const posts = [
    { title: 'Start with a comfortable breath', excerpt: 'A short breathing routine helps new swimmers settle into the water.', body: 'Take a breath above the surface, then breathe out slowly in the water. Practice in shallow water with a qualified instructor nearby. Build comfort before adding a full stroke.' },
    { title: 'Build a steady freestyle rhythm', excerpt: 'Use a relaxed kick and a repeatable breathing pattern.', body: 'Keep the kick small and consistent. Turn the head with the body to breathe, rather than lifting it straight up. Pause and reset whenever the rhythm becomes rushed.' },
    { title: 'Prepare for your first swim meet', excerpt: 'A simple checklist can make a practice meet less stressful.', body: 'Bring goggles, a cap, a towel, water, and a spare suit. Arrive early enough to learn the pool layout and warm-up plan. Ask the coach when you should report for your event.' }
  ];
  for (const event of events) await Event.updateOne({ title: event.title }, { $setOnInsert: event }, { upsert: true });
  for (const post of posts) await Post.updateOne({ title: post.title }, { $setOnInsert: { ...post, author: admin._id } }, { upsert: true });
  console.log('Demo swim tips and events are ready. Dates and places are fictional.');
  await mongoose.disconnect();
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
