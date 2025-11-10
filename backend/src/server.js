import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import productsRouter from './routes/products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Routes
app.use('/api/products', productsRouter);

// Mongo connection (optional)
const uri = process.env.MONGODB_URI;

async function start() {
  if (uri) {
    try {
      await mongoose.connect(uri, { dbName: 'ecommerce' });
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('MongoDB connection failed. Falling back to in-memory data.', err.message);
    }
  } else {
    console.log('No MONGODB_URI provided. Using in-memory data.');
  }

  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
}

start();
