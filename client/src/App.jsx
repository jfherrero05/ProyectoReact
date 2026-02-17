import React, { useState, useEffect } from 'react';
import HeaderSteps from './components/HeaderSteps/HeaderSteps';
import SearchBar from './components/SearchBar/SearchBar';
import TripList from './components/TripList/TripList';
import SeatSelector from './components/SeatSelector/SeatSelector';
import SummarySidebar from './components/SummarySidebar/SummarySidebar';
import ExtrasSelector from './components/ExtrasSelector/ExtrasSelector';
import PassengerForm from './components/PassengerForm/PassengerForm';
import PaymentForm from './components/PaymentForm/PaymentForm';

function App() {
  const [trips, setTrips] = useState([]);
  const [filteredTrips, setFilteredTrips] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState(null);
  // Booking State
  const [currentStep, setCurrentStep] = useState(1);
  const [extras, setExtras] = useState({});
  const [passengerData, setPassengerData] = useState({});
  
  // Search State
  const [passengers, setPassengers] = useState({ adulto: 1, joven: 0, mayor: 0, nino: 0, bebe: 0 }); // Default
  const [totalPassengers, setTotalPassengers] = useState(1);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Trips on Load
  useEffect(() => {
    fetch('http://localhost:5000/api/trips')
      .then(res => res.json())
      .then(data => {
        setTrips(data);
        setLoading(false);
      })
      .catch(err => console.error("Error fetching trips:", err));
  }, []);

  // Fetch Seats when Trip Selected
  useEffect(() => {
    if (selectedTripId) {
      fetch(`http://localhost:5000/api/seats/${selectedTripId}`)
        .then(res => res.json())
        .then(data => setSeats(data))
        .catch(err => console.error("Error fetching seats:", err));
    } else {
        setSeats([]);
    }
  }, [selectedTripId]);

  const handleSelectTrip = (id) => {
    if (selectedTripId === id) {
        setSelectedTripId(null);
        setSelectedSeats([]);
        setCurrentStep(1); // Reset step
    } else {
        setSelectedTripId(id);
        setSelectedSeats([]);
        setCurrentStep(1); // Start at step 1
    }
  };

  const handleToggleSeat = (seatNum) => {
    if (selectedSeats.includes(seatNum)) {
        setSelectedSeats(selectedSeats.filter(s => s !== seatNum));
    } else {
        if (selectedSeats.length < totalPassengers) {
            setSelectedSeats([...selectedSeats, seatNum]);
        } else {
            alert(`Has seleccionado ${totalPassengers} pasajero(s). No puedes seleccionar más asientos.`);
        }
    }
  };

  const handleSearch = ({ origin, destination, date, passengers }) => {
    setLoading(true);
    setPassengers(passengers); // Store passenger breakdown
    
    // Calculate total passengers
    const count = Object.values(passengers).reduce((a, b) => a + b, 0);
    setTotalPassengers(count > 0 ? count : 1); 

    // Simulate API delay/processing
    setTimeout(() => {
        const results = trips.filter(trip => {
            const tripOrigin = trip.origin.toLowerCase();
            const searchOrigin = origin.toLowerCase().split('(')[0].trim(); 
            const originMatch = tripOrigin.includes(searchOrigin) || searchOrigin.includes(tripOrigin);
            
            const tripDest = trip.destination.toLowerCase();
            const searchDest = destination.toLowerCase().split('(')[0].trim();
            const destMatch = tripDest.includes(searchDest) || searchDest.includes(tripDest);
            
            return originMatch && destMatch;
        });

        setFilteredTrips(results);
        setHasSearched(true);
        setLoading(false);
        setSelectedTripId(null);
        setCurrentStep(1);
    }, 500);
  };

  const handleNextStep = async () => {
      // Validation for Step 1 (Seats)
      if (currentStep === 1) {
        if (selectedSeats.length !== totalPassengers) {
            alert(`Debes seleccionar ${totalPassengers} asiento(s) para continuar.`);
            return;
        }
        setCurrentStep(2);
      } 
      // Validation for Step 2 (Extras) -> No validation needed, optional
      else if (currentStep === 2) {
          setCurrentStep(3);
      }
      // Validation for Step 3 (Data)
      else if (currentStep === 3) {
          // Check if all passengers have name/surname/dni
          // Simplified validation
          setCurrentStep(4);
      }
      // Step 4 is Payment (handled by handleBook)
      else if (currentStep === 4) {
          await handleBook();
      }
  };

  const handleBook = async () => {
    try {
        const res = await fetch('http://localhost:5000/api/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                tripId: selectedTripId, 
                selectedSeats,
                extras,
                passengerData 
            })
        });
        const data = await res.json();
        
        if (data.success) {
            alert('¡Reserva realizada con éxito!');
            // Reset
            const seatRes = await fetch(`http://localhost:5000/api/seats/${selectedTripId}`);
            const seatData = await seatRes.json();
            setSeats(seatData);
            setSelectedSeats([]);
            setSelectedTripId(null);
            setHasSearched(false);
            setCurrentStep(1);
        } else {
            alert('Error: ' + data.error);
        }
    } catch (e) {
        alert('Error conectando con el servidor');
    }
  };

  const selectedTrip = trips.find(t => t.id === selectedTripId);

  // Components to render based on step
  const renderStepContent = () => {
      if (!selectedTripId) return null;

      switch(currentStep) {
          case 1:
              return (
                <div className="animate-fade-in-down">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Elige tus asientos</h2>
                    <SeatSelector 
                        seats={seats}
                        selectedSeats={selectedSeats}
                        onToggleSeat={handleToggleSeat}
                    />
                </div>
              );
          case 2:
              return (
                  <div className="animate-fade-in-down">
                      <ExtrasSelector extras={extras} onChange={setExtras} />
                  </div>
              );
          case 3:
               return (
                  <div className="animate-fade-in-down">
                      <PassengerForm 
                        passengers={passengers} 
                        passengerData={passengerData}
                        setPassengerData={setPassengerData}
                      />
                  </div>
              );
          case 4:
              return (
                  <div className="animate-fade-in-down">
                      <PaymentForm />
                  </div>
              );
          default:
              return null;
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <HeaderSteps currentStep={currentStep} />
      
      <main className="flex-grow container mx-auto px-4 py-6 max-w-6xl">
        {/* Search Bar only visible on Step 1 */}
        {currentStep === 1 && (
            <div className="mb-6">
                <SearchBar onSearch={handleSearch} />
            </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column: Results & Content */}
            <div className="flex-1">
                {/* Show TripList only on Step 1 */}
                {currentStep === 1 && (
                    <>
                        {!hasSearched ? (
                            <div className="flex flex-col items-center justify-center p-12 text-gray-400 bg-white border border-gray-200 rounded-lg border-dashed">
                                <div className="text-4xl mb-2">🚌</div>
                                <p>Selecciona origen, destino y fecha para buscar tu viaje.</p>
                            </div>
                        ) : loading ? (
                            <div className="text-center p-10 animate-pulse">Buscando mejores opciones...</div>
                        ) : filteredTrips.length === 0 ? (
                            <div className="text-center p-10 bg-white border border-gray-200 rounded">
                                <p className="text-gray-600">No se encontraron viajes para esta ruta.</p>
                                <button onClick={() => setFilteredTrips(trips)} className="text-primary underline mt-2 text-sm">Ver todos los viajes disponibles (Demo)</button>
                            </div>
                        ) : (
                            <div className={selectedTripId ? "hidden" : "block"}>
                                <TripList 
                                    trips={filteredTrips} 
                                    selectedTripId={selectedTripId} 
                                    onSelectTrip={handleSelectTrip} 
                                />
                            </div>
                        )}
                    </>
                )}

                {/* Wizard Content */}
                {selectedTripId && renderStepContent()}
            </div>

            {/* Right Column: Sidebar */}
            {selectedTripId && (
                <div className="w-full lg:w-80">
                    <SummarySidebar 
                        selectedTrip={selectedTrip}
                        selectedSeats={selectedSeats}
                        extras={extras}
                        onBook={handleNextStep}
                        step={currentStep}
                    />
                </div>
            )}
        </div>
      </main>

      <footer className="bg-gray-800 text-white text-center py-4 text-xs">
         <p>© 2026 Alsa Clone. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
