const tripService = require('../services/tripService');

const getTrips = (req, res) => {
    try {
        const trips = tripService.getAllTrips();
        res.json(trips);
    } catch (error) {
         res.status(500).json({ error: error.message });
    }
};

const getSeats = (req, res) => {
    try {
        const { tripId } = req.params;
        const seats = tripService.getSeatsForTrip(tripId);
        res.json(seats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const bookSeats = (req, res) => {
    try {
         const { tripId, selectedSeats } = req.body;
         const result = tripService.bookSeats(tripId, selectedSeats);
         res.json(result);
    } catch (error) {
        if (error.status) {
            return res.status(error.status).json({ error: error.message });
        }
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getTrips,
    getSeats,
    bookSeats
};
