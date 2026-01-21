import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import moviesRouter from './routes/movies';
import showsRouter from './routes/shows';
import seatsRouter from './routes/seats';
import bookingsRouter from './routes/bookings';
import authRouter from './routes/auth';
import cors from 'cors';

const corsOptions = {
  origin: '*',
  credentials: true,
};

const app = express();
const PORT = process.env.PORT || 3000;

// console.log('[DEBUG] API_KEY exists:', apiKey);
// console.log('[DEBUG] API_KEY length:', apiKey?.length || 0);

// Check if intents.json exists
const fs = require('fs');
const path = require('path');
const intentFile = path.join(process.cwd(), 'intents.json');
console.log('[DEBUG] intents.json path:', intentFile);
console.log('[DEBUG] intents.json exists:', fs.existsSync(intentFile));

// DISABLED: watch() syncs to remote Sonex API which is currently down
// This causes infinite retry loops: "[sonex] Creating session..." → "fetch failed" → retry
// Uncomment when remote Sonex service is available
// watch(apiKey!);
console.log('[INFO] Sonex watcher disabled (remote API unavailable). Local API endpoints still work.');
app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use('/auth', authRouter);
// app.use('/api', authRouter);
app.use('/movies', moviesRouter);
app.use('/shows', showsRouter);
app.use('/seats', seatsRouter);
app.use('/bookings', bookingsRouter);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

