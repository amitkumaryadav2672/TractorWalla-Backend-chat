const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/chat_db');
  
  await User.deleteMany({}); // Start fresh
  
  const amit = await User.create({ username: 'Amit' });
  const sumit = await User.create({ username: 'Sumit' });
  
  console.log('--- TEST USERS CREATED ---');
  console.log(`Amit ID: ${amit._id}`);
  console.log(`Sumit ID: ${sumit._id}`);
  console.log('---------------------------');
  
  process.exit();
};

seed();
