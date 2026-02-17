import React from 'react';
import './SummarySidebar.css';

export default function SummarySidebar({ selectedTrip, selectedSeats, extras = {}, onBook, step }) {
  const seatPrice = selectedTrip ? selectedTrip.price : 0;
  const seatsTotal = selectedSeats.length * seatPrice;
  
  // Calculate extras total
  const extrasTotal = Object.values(extras).reduce((a, b) => a + b, 0);
  
  const total = seatsTotal + extrasTotal;

  return (
    <div className="bg-white border border-gray-200 shadow-sm sticky top-4">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-700">Resumen</h2>
      </div>
      
      <div className="p-4">
        {selectedTrip && (
            <div className="mb-4 text-sm">
                <div className="font-bold text-primary">{selectedTrip.origin} - {selectedTrip.destination}</div>
                <div className="text-gray-500">Salida: {selectedTrip.departure}</div>
            </div>
        )}

        {selectedSeats.length > 0 && (
            <div className="mb-4 text-sm border-t border-gray-100 pt-2">
                <div className="flex justify-between">
                    <span>Asientos ({selectedSeats.length})</span>
                    <span>{seatsTotal.toFixed(2).replace('.', ',')} €</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                    {selectedSeats.join(', ')}
                </div>
            </div>
        )}

        {Object.keys(extras).length > 0 && (
            <div className="mb-4 text-sm border-t border-gray-100 pt-2">
                <div className="font-bold text-gray-600 mb-1">Extras</div>
                {Object.entries(extras).map(([key, price]) => (
                    <div key={key} className="flex justify-between text-gray-500">
                        <span className="capitalize">{key}</span>
                        <span>{price.toFixed(2).replace('.', ',')} €</span>
                    </div>
                ))}
            </div>
        )}

        <div className="flex justify-between items-center text-xl font-bold text-gray-800 mt-6 mb-4">
            <span>Total <span className="text-xs font-normal text-gray-500">(IVA incluido)</span></span>
            <span className="text-action">{total.toFixed(2).replace('.', ',')} €</span>
        </div>

        <button 
            onClick={onBook}
            disabled={selectedSeats.length === 0}
            className="w-full bg-action hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded transition-colors"
        >
            {step === 4 ? 'Pagar' : 'Continuar'}
        </button>
        
        <div className="mt-4 text-center text-xs text-gray-400 flex items-center justify-center gap-1">
            🔒 Pago seguro garantizado
        </div>
      </div>
    </div>
  );
}
