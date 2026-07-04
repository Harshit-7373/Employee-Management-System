const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✓ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('\nPlease ensure:');
    console.error('1. MongoDB Atlas account is created');
    console.error('2. Cluster is created and running');
    console.error('3. MONGODB_URI in .env is correct');
    console.error('4. IP address is whitelisted in MongoDB Atlas');
    console.error('5. Database user has correct permissions\n');
    process.exit(1);
  }
};

module.exports = connectDB;
