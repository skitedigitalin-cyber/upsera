import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import receiptRoutes from './routes/receipts.js';
import accountRoutes from './routes/accounts.js';
import leadRoutes from './routes/leads.js';
import configRoutes from './routes/config.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ limit: '50mb' }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/receipts', receiptRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/config', configRoutes);

app.get('/', (req, res) => {
  res.send('Upsera Admin API is running');
});

// MongoDB Connection
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      console.log('Connected to MongoDB Atlas');
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((error) => {
      console.error('Error connecting to MongoDB:', error.message);
    });
} else {
  console.log('MONGODB_URI not found in .env file. Server not starting.');
}
