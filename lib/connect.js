import mongoose from 'mongoose';

const connect = async () => {
  if (mongoose.connection.readyState >= 1) {
    console.log('Database is already connected');
    return mongoose.connection;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Database connected successfully');
    return mongoose.connection;
  } catch (error) {
    console.error('Database connection failed:', error.message);
    throw new Error('Database connection error');
  }
};

export default connect;
