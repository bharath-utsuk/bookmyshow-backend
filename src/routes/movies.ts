import { Router, Request, Response } from 'express';
import { movies } from '../data';

const router = Router();

// GET /movies - List all movies
router.get('/', (_req: Request, res: Response) => {
  res.json(movies);
});

// GET /movies/:id - Get movie by ID
router.get('/:id', (req: Request, res: Response) => {
  const movie = movies.find(m => m.id === req.params.id);
  if (!movie) {
    res.status(404).json({ error: 'Movie not found' });
    return;
  }
  res.json(movie);
});

export default router;

