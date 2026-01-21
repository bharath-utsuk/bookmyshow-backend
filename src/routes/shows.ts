import { Router, Request, Response } from 'express';
import { shows, movies, theaters } from '../data';

const router = Router();

// GET /shows - List all shows (optionally filter by movieId)
router.get('/', (req: Request, res: Response) => {
  const { movieId } = req.query;
  
  let result = shows;
  if (movieId) {
    result = shows.filter(s => s.movieId === movieId);
  }

  // Enrich with movie and theater details
  const enriched = result.map(show => ({
    ...show,
    movie: movies.find(m => m.id === show.movieId),
    theater: theaters.find(t => t.id === show.theaterId),
  }));

  res.json(enriched);
});

// GET /shows/:id - Get show by ID
router.get('/:id', (req: Request, res: Response) => {
  const show = shows.find(s => s.id === req.params.id);
  if (!show) {
    res.status(404).json({ error: 'Show not found' });
    return;
  }

  res.json({
    ...show,
    movie: movies.find(m => m.id === show.movieId),
    theater: theaters.find(t => t.id === show.theaterId),
  });
});

export default router;

