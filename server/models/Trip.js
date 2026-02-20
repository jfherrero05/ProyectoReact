const TRIPS = [
  // Sevilla <-> Mérida
  { id: 1, origin: "Sevilla (Plaza De Armas)", destination: "Mérida", departure: "09:00", arrival: "11:10", duration: "2h 10min", price: 18.12, type: "Normal" },
  { id: 2, origin: "Sevilla (Plaza De Armas)", destination: "Mérida", departure: "14:30", arrival: "16:40", duration: "2h 10min", price: 18.12, type: "Supra" },
  { id: 3, origin: "Sevilla (Plaza De Armas)", destination: "Mérida", departure: "20:30", arrival: "22:40", duration: "2h 10min", price: 25.50, type: "Alsa Plus" },

  // Mérida -> Sevilla
  { id: 4, origin: "Mérida", destination: "Sevilla (Plaza De Armas)", departure: "07:15", arrival: "09:30", duration: "2h 15min", price: 18.12, type: "Normal" },
  { id: 5, origin: "Mérida", destination: "Sevilla (Plaza De Armas)", departure: "15:00", arrival: "17:10", duration: "2h 10min", price: 18.12, type: "Supra" },

  // Sevilla <-> Madrid
  { id: 6, origin: "Sevilla (Plaza De Armas)", destination: "Madrid (Estación Sur)", departure: "08:00", arrival: "14:00", duration: "6h 00min", price: 35.40, type: "Normal" },
  { id: 7, origin: "Sevilla (Plaza De Armas)", destination: "Madrid (Estación Sur)", departure: "11:30", arrival: "17:00", duration: "5h 30min", price: 42.50, type: "Supra" },
  { id: 8, origin: "Sevilla (Plaza De Armas)", destination: "Madrid (Estación Sur)", departure: "23:59", arrival: "06:00", duration: "6h 01min", price: 29.90, type: "Eurobus" },
  { id: 9, origin: "Madrid (Estación Sur)", destination: "Sevilla (Plaza De Armas)", departure: "09:00", arrival: "15:00", duration: "6h 00min", price: 35.40, type: "Normal" },

  // Málaga <-> Granada
  { id: 10, origin: "Málaga", destination: "Granada", departure: "10:00", arrival: "11:30", duration: "1h 30min", price: 12.50, type: "Normal" },
  { id: 11, origin: "Málaga", destination: "Granada", departure: "16:00", arrival: "17:45", duration: "1h 45min", price: 14.00, type: "Supra" },
  { id: 12, origin: "Granada", destination: "Málaga", departure: "08:30", arrival: "10:00", duration: "1h 30min", price: 12.50, type: "Normal" },

  // Sevilla <-> Huelva
  { id: 13, origin: "Sevilla (Plaza De Armas)", destination: "Huelva", departure: "09:30", arrival: "10:45", duration: "1h 15min", price: 9.80, type: "Normal" },
  { id: 14, origin: "Huelva", destination: "Sevilla (Plaza De Armas)", departure: "18:00", arrival: "19:15", duration: "1h 15min", price: 9.80, type: "Normal" },

  // Sevilla <-> Lisboa
  { id: 15, origin: "Sevilla (Plaza De Armas)", destination: "Lisboa (Oriente)", departure: "14:00", arrival: "21:00", duration: "8h 00min" , price: 45.00, type: "Internacional" },
  { id: 16, origin: "Lisboa (Oriente)", destination: "Sevilla (Plaza De Armas)", departure: "08:00", arrival: "16:00", duration: "7h 00min" , price: 48.00, type: "Internacional" },

  // Córdoba <-> Madrid
  { id: 17, origin: "Córdoba", destination: "Madrid (Estación Sur)", departure: "10:15", arrival: "14:30", duration: "4h 15min", price: 28.30, type: "Normal" },
  
  // Cádiz <-> Sevilla
  { id: 18, origin: "Cádiz", destination: "Sevilla (Plaza De Armas)", departure: "07:00", arrival: "08:45", duration: "1h 45min", price: 14.20, type: "Normal" }

];

const getAllTrips = () => {
    return TRIPS;
};

const getTripById = (id) => {
    return TRIPS.find(trip => trip.id === parseInt(id));
};

module.exports = {
    getAllTrips,
    getTripById
};
