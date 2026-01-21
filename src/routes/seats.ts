import { Router, Request, Response } from 'express';
import { seats } from '../data';

const router = Router();

// GET /seats?showId=xxx - Get seat availability for a show
router.get('/', (req: Request, res: Response) => {
  const { showId } = req.query;
  
  if (!showId) {
    res.status(400).json({ error: 'showId query parameter is required' });
    return;
  }

  const showSeats = seats.filter(s => s.showId === showId);
  if (showSeats.length === 0) {
    res.status(404).json({ error: 'No seats found for this show' });
    return;
  }

  const available = showSeats.filter(s => !s.isBooked);
  const booked = showSeats.filter(s => s.isBooked);

  res.json({
    showId,
    totalSeats: showSeats.length,
    availableCount: available.length,
    bookedCount: booked.length,
    seats: showSeats.map(s => ({
      id: s.id,
      row: s.row,
      number: s.number,
      isBooked: s.isBooked,
    })),
  });
});

export default router;

