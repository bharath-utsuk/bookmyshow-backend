import { Movie, Theater, Show, Seat, Booking } from './types';

export const movies: Movie[] = [
  { id: 'm1', title: 'Inception', genre: 'Sci-Fi', duration: 148, language: 'English', rating: 8.8 },
  { id: 'm2', title: 'The Dark Knight', genre: 'Action', duration: 152, language: 'English', rating: 9.0 },
  { id: 'm3', title: 'Interstellar', genre: 'Sci-Fi', duration: 169, language: 'English', rating: 8.6 },
];

export const theaters: Theater[] = [
  { id: 't1', name: 'PVR Cinemas', location: 'Downtown', totalSeats: 100 },
  { id: 't2', name: 'INOX', location: 'Mall Road', totalSeats: 80 },
];

function generateShowsForNext3Days(): Show[] {
  const result: Show[] = [];
  const showHoursUtc = [10, 13, 16, 19, 22]; // 5 shows/day
  const basePriceByMovie: Record<string, number> = { m1: 250, m2: 280, m3: 350 };

  const today = new Date();
  const startOfTodayUtc = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));

  for (const movie of movies) {
    for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
      for (let i = 0; i < showHoursUtc.length; i++) {
        const d = new Date(startOfTodayUtc);
        d.setUTCDate(d.getUTCDate() + dayOffset);
        d.setUTCHours(showHoursUtc[i], 0, 0, 0);

        const y = d.getUTCFullYear();
        const m = String(d.getUTCMonth() + 1).padStart(2, '0');
        const day = String(d.getUTCDate()).padStart(2, '0');
        const dateKey = `${y}${m}${day}`;

        result.push({
          id: `s-${movie.id}-${dateKey}-${i + 1}`,
          movieId: movie.id,
          theaterId: i % 2 === 0 ? 't1' : 't2',
          startTime: d.toISOString(),
          price: basePriceByMovie[movie.id] ?? 300,
        });
      }
    }
  }

  return result;
}

export const shows: Show[] = generateShowsForNext3Days();

// Generate seats for each show
function generateSeats(): Seat[] {
  const seats: Seat[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const seatsPerRow = 10;

  for (const show of shows) {
    for (const row of rows) {
      for (let num = 1; num <= seatsPerRow; num++) {
        seats.push({
          id: `${show.id}-${row}${num}`,
          showId: show.id,
          row,
          number: num,
          isBooked: false,
        });
      }
    }
  }
  return seats;
}

export const seats: Seat[] = generateSeats();
export const bookings: Booking[] = [];

