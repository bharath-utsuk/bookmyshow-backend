import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { bookings, seats, shows } from '../data';

const router = Router();

interface BookingRequest {
  showId: string;
  seatIds: string[];
  userId: string;
}

// POST /bookings - Create a new booking
router.post('/', (req: Request, res: Response) => {
  const { showId, seatIds, userId } = req.body as BookingRequest;

  // Validate input
  if (!showId || !seatIds?.length || !userId) {
    res.status(400).json({ error: 'showId, seatIds, and userId are required' });
    return;
  }

  // Check if show exists
  const show = shows.find(s => s.id === showId);
  if (!show) {
    res.status(404).json({ error: 'Show not found' });
    return;
  }

  // Validate seats belong to show and are available
  const requestedSeats = seats.filter(s => seatIds.includes(s.id) && s.showId === showId);
  
  if (requestedSeats.length !== seatIds.length) {
    res.status(400).json({ error: 'One or more seats are invalid for this show' });
    return;
  }

  const alreadyBooked = requestedSeats.filter(s => s.isBooked);
  if (alreadyBooked.length > 0) {
    res.status(409).json({ 
      error: 'Some seats are already booked',
      bookedSeats: alreadyBooked.map(s => s.id),
    });
    return;
  }

  // Mark seats as booked
  for (const seat of requestedSeats) {
    seat.isBooked = true;
  }

  // Create booking
  const booking = {
    id: uuidv4(),
    showId,
    seatIds,
    userId,
    totalAmount: show.price * seatIds.length,
    bookedAt: new Date().toISOString(),
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// GET /bookings/:id - Get booking by ID
router.get('/:id', (req: Request, res: Response) => {
  const booking = bookings.find(b => b.id === req.params.id);
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }
  res.json(booking);
});

// GET /bookings?userId=xxx - Get bookings by user
router.get('/', (req: Request, res: Response) => {
  const { userId } = req.query;
  
  if (!userId) {
    res.status(400).json({ error: 'userId query parameter is required' });
    return;
  }

  const userBookings = bookings.filter(b => b.userId === userId);
  res.json(userBookings);
});

export default router;

