require('dotenv').config({ path: './config.env' });

const mongoose = require('mongoose');
const app = require('./app');

process.on('uncaughtException',err =>{
  console.log('UNCAUGHT EXCEPTION! Shutting down...')
  console.log(err.name, err.message)
    process.exit(1)
})

const DB = process.env.DATABASE.replace(
  `<PASSWORD>`,
  process.env.DATABASE_PASSWORD,
);

const port = process.env.PORT || 3000;
let server;

const startServer = async () => {
  try {
    await mongoose.connect(DB, { serverSelectionTimeoutMS: 10000 });
    console.log('DB connection successful!');

    server = app.listen(port, () => {
      console.log(`App running on port ${port}...`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.name, err.message);
    process.exit(1);
  }
};

startServer();

process.on('unhandledRejection',err =>{
  console.log('UNHANDLED REJECTION! Shutting down...')
  console.log(err.name, err.message)
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
})

