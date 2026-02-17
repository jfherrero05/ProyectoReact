import React from 'react';
import clsx from 'clsx';
import { User } from 'lucide-react';
import './SeatSelector.css';

export default function SeatSelector({ seats, selectedSeats, onToggleSeat }) {
    if (!seats || seats.length === 0) return <div className="p-8 text-center text-gray-500">Cargando mapa de asientos...</div>;

    // Fixed layout for demo: 4 columns
    const rows = 10; 

    return (
        <div className="bg-gray-100 p-6 rounded-lg border border-gray-200 mt-4 max-w-sm mx-auto">
            <h3 className="text-center font-bold text-gray-700 mb-4">Selecciona tus asientos</h3>
            <div className="flex flex-col gap-2">
                {Array.from({ length: rows }).map((_, rowIndex) => {
                    const rowSeats = seats.filter(s => Math.ceil(s.seatNumber / 4) === rowIndex + 1);
                    return (
                        <div key={rowIndex} className="flex justify-between items-center bg-white p-2 rounded shadow-sm">
                            {/* Left Side (seats 1, 2 of the row generally) */}
                            <div className="flex gap-2">
                                {renderSeat(rowSeats[0], selectedSeats, onToggleSeat)}
                                {renderSeat(rowSeats[1], selectedSeats, onToggleSeat)}
                            </div>
                             {/* Aisle */}
                            <div className="w-8 text-center text-xs text-gray-300">{rowIndex + 1}</div>
                             {/* Right Side */}
                            <div className="flex gap-2">
                                {renderSeat(rowSeats[2], selectedSeats, onToggleSeat)}
                                {renderSeat(rowSeats[3], selectedSeats, onToggleSeat)}
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="flex justify-center gap-4 mt-6 text-xs">
                 <div className="flex items-center gap-1"><div className="w-4 h-4 bg-white border border-green-500 rounded"></div> Libre</div>
                 <div className="flex items-center gap-1"><div className="w-4 h-4 bg-gray-300 rounded cursor-not-allowed"></div> Ocupado</div>
                 <div className="flex items-center gap-1"><div className="w-4 h-4 bg-primary text-white flex items-center justify-center rounded">✓</div> Seleccionado</div>
            </div>
        </div>
    );
}

function renderSeat(seat, selectedSeats, onToggleSeat) {
    if (!seat) return <div className="w-8 h-8"></div>;

    const isSelected = selectedSeats.includes(seat.seatNumber);
    const isOccupied = seat.isOccupied;

    return (
        <button
            disabled={isOccupied}
            onClick={(e) => { e.stopPropagation(); onToggleSeat(seat.seatNumber); }}
            className={clsx(
                "w-8 h-8 rounded border flex items-center justify-center transition-colors text-xs font-bold relative",
                isOccupied 
                    ? "bg-gray-300 border-gray-300 text-gray-500 cursor-not-allowed" 
                    : isSelected
                        ? "bg-primary border-primary text-white"
                        : "bg-white border-green-500 text-green-700 hover:bg-green-50"
            )}
        >
            {seat.seatNumber}
            {isSelected && <User className="w-4 h-4 absolute" />}
        </button>
    );
}
