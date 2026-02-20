const Trip = require('../models/Trip');
const Seat = require('../models/Seat');

const getAllTrips = () => {
    return Trip.getAllTrips();
};

const getTripById = (id) => {
    return Trip.getTripById(id);
};

const getSeatsForTrip = (tripId) => {
    return Seat.getSeatsForTrip(tripId);
};

const bookSeats = (tripId, selectedSeats) => {
    // Initialize seats if not exists
    const currentSeats = Seat.getSeatsForTrip(tripId);
    
    if (!currentSeats) {
        throw new Error("Trip not found or seats not initialized");
    }

    // Check availability
    const unavailable = selectedSeats.filter((seatNum) => {
        const seat = currentSeats.find((s) => s.seatNumber === seatNum);
        return !seat || seat.isOccupied;
    });

    if (unavailable.length > 0) {
        const error = new Error(`Seats ${unavailable.join(", ")} are already occupied.`);
        error.status = 400; // Custom property to handle in controller
        throw error;
    }

    // Mark as occupied
    selectedSeats.forEach((seatNum) => {
        Seat.updateSeatStatus(tripId, seatNum, true);
    });

    return { success: true, message: "Booking successful!" };
};

module.exports = {
    getAllTrips,
    getTripById,
    getSeatsForTrip,
    bookSeats
};
