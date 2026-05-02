const mongoose = require('mongoose');


const connectDB = async () => {
  try {
    console.log(process.env.MONGODB_URL); // should print your URI
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('✅ Database connected successfully...');
  } catch (error) {
    console.error('❌ Failed to connect database:', error.message);
  }
};

module.exports = connectDB;
