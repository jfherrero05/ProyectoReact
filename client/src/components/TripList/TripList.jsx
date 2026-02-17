import React from 'react';
import { ArrowRight, Star, Cat, Bike, Info } from 'lucide-react';
import clsx from 'clsx';
import './TripList.css';

export default function TripList({ trips, selectedTripId, onSelectTrip }) {
  return (
    <div className="w-full">
      {/* Trips */}
      <div className="space-y-4">
        {trips.map(trip => (
          <div 
            key={trip.id} 
            className={clsx(
                "bg-white border p-4 rounded cursor-pointer transition-all hover:shadow-md",
                selectedTripId === trip.id ? "border-primary ring-1 ring-primary" : "border-gray-200"
            )}
            onClick={() => onSelectTrip(trip.id)}
          >
            <div className="flex justify-between items-center">
                <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">{trip.departure}</div>
                    <div className="text-xs text-gray-500">{trip.origin}</div>
                </div>
                <div className="flex flex-col items-center px-4 w-32">
                    <span className="text-xs text-gray-400">{trip.duration}</span>
                    <ArrowRight className="text-gray-300 w-full" />
                </div>
                <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">{trip.arrival}</div>
                    <div className="text-xs text-gray-500">{trip.destination}</div>
                </div>
                <div className="text-right pl-4 border-l border-gray-100 ml-4 min-w-[100px]">
                    <div className="text-2xl font-bold text-action text-right">{trip.price.toFixed(2).replace('.', ',')} €</div>
                    <div className="text-xs text-primary text-right flex items-center justify-end gap-1">
                        Super Flex <Info className="w-3 h-3" />
                    </div>
                </div>
            </div>
            
            <div className="mt-3 flex gap-3 text-gray-400">
                <div className="bg-primary text-white p-1 rounded"><Star className="w-3 h-3" /></div>
                <Cat className="w-5 h-5" />
                <Bike className="w-5 h-5" />
                <span className="text-xs text-primary pt-1">Directo</span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
