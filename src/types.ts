export interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: number; // minutes
  language: string;
  rating: number;
}

export interface Theater {
  id: string;
  name: string;
  location: string;
  totalSeats: number;
}

export interface Show {
  id: string;
  movieId: string;
  theaterId: string;
  startTime: string; // ISO datetime
  price: number;
}

export interface Seat {
  id: string;
  showId: string;
  row: string;
  number: number;
  isBooked: boolean;
}

export interface Booking {
  id: string;
  showId: string;
  seatIds: string[];
  userId: string;
  totalAmount: number;
  bookedAt: string;
}

