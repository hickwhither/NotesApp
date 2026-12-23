import express from 'express';
import cors from 'cors';
import noteRoutes from './routes/noteRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(cors({ origin: process.env.ORIGIN_URL }));
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('SERN Notes API is running!');
});

app.use('/api/notes', noteRoutes);
app.use(errorHandler);

export default app;
