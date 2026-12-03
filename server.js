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
mongoose
  .connect(DB)
  .then(() => console.log('DB connection Successful!'))
  .catch((err) => console.error('MongoDB connection failed:', err.name, err.message));

// console.log(process.env);
const port = process.env.PORT || 3000;
const server =app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

process.on('unhandledRejection',err =>{
  console.log('UNHANDLED REJECTION! Shutting down...')
  console.log(err.name, err.message)
  server.close(()=>{
  process.exit(1)
  })
})


// git test 
let test = 'test'