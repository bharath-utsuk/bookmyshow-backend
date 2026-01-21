# BookMyShow API

Simple movie booking backend API built with Node.js and TypeScript.

## Setup

```bash
npm install
npm run dev
```

## API Endpoints

### Movies
- `GET /movies` - List all movies
- `GET /movies/:id` - Get movie by ID

### Shows
- `GET /shows` - List all shows
- `GET /shows?movieId=m1` - Filter shows by movie
- `GET /shows/:id` - Get show details

### Seats
- `GET /seats?showId=s1` - Get seat availability for a show

### Bookings
- `POST /bookings` - Create booking
- `GET /bookings/:id` - Get booking by ID
- `GET /bookings?userId=user1` - Get user's bookings

## Example: Book Seats

```bash
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{"showId":"s1","seatIds":["s1-A1","s1-A2"],"userId":"user1"}'
```

