const SEAT_CACHE = {};

// Seat layout: 10 rows of 4 seats (40 seats total)
// Simplified seat map generation
const generateSeats = (tripId) => {
  const seats = [];
  for (let i = 1; i <= 40; i++) {
    // Random occupancy (about 40% occupied)
    const isOccupied = Math.random() < 0.4;
    seats.push({
      seatNumber: i,
      isOccupied: isOccupied,
    });
  }
  return seats;
};

const getSeatsForTrip = (tripId) => {
    if (!SEAT_CACHE[tripId]) {
        SEAT_CACHE[tripId] = generateSeats(tripId);
    }
    return SEAT_CACHE[tripId];
};

const updateSeatStatus = (tripId, seatNumber, isOccupied) => {
     if (!SEAT_CACHE[tripId]) {
        return null; // or throw error
    }
    const seats = SEAT_CACHE[tripId];
    const seat = seats.find(s => s.seatNumber === seatNumber);
    if (seat) {
        seat.isOccupied = isOccupied;
        return seat;
    }
    return null;
}

const getCachedSeats = (tripId) => {
    return SEAT_CACHE[tripId];
}

module.exports = {
    getSeatsForTrip,
    updateSeatStatus,
    getCachedSeats
};
