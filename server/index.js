import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRouter from './routes/auth.routes.js';
import entryRouter from './routes/entry.routes.js';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = 8000;

// Connect to the database
connectDB();

//Middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/entries', entryRouter);

// Basic Route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});