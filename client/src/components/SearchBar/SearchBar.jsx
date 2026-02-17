import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Calendar, User, ArrowRightLeft, Tag, ChevronDown, Plus, Minus } from 'lucide-react';
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
  const [origin, setOrigin] = useState("Sevilla (Plaza De Armas)");
  const [destination, setDestination] = useState("Mérida");
  const [date, setDate] = useState("2026-02-17");
  const [returnDate, setReturnDate] = useState("");
  
  // Dropdown States
  const [showOrigin, setShowOrigin] = useState(false);
  const [showDest, setShowDest] = useState(false);
  const [showPassengers, setShowPassengers] = useState(false);
  
  const [passengers, setPassengers] = useState({
    adulto: 0,
    joven: 1,
    mayor: 0,
    nino: 0,
    bebe: 0
  });

  const originRef = useRef(null);
  const destRef = useRef(null);
  const passengerRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (originRef.current && !originRef.current.contains(event.target)) {
        setShowOrigin(false);
      }
      if (destRef.current && !destRef.current.contains(event.target)) {
        setShowDest(false);
      }
      if (passengerRef.current && !passengerRef.current.contains(event.target)) {
        setShowPassengers(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handlePassengerChange = (type, operation) => {
    setPassengers(prev => {
        const newValue = operation === 'inc' ? prev[type] + 1 : prev[type] - 1;
        if (newValue < 0) return prev;
        return { ...prev, [type]: newValue };
    });
  };


  const getPassengerSummary = () => {
     let summary = [];
     if (passengers.adulto > 0) summary.push(`${passengers.adulto} Adulto`);
     if (passengers.joven > 0) summary.push(`${passengers.joven} Joven`);
     if (passengers.mayor > 0) summary.push(`${passengers.mayor} Mayor`);
     if (passengers.nino > 0) summary.push(`${passengers.nino} Niño`);
     if (passengers.bebe > 0) summary.push(`${passengers.bebe} Bebé`);
     
     if (summary.length === 0) return "Seleccionar pasajeros";
     return summary.join(', ');
  };

  const categories = [
      { id: 'adulto', label: 'Adulto', sub: 'De 26 a 59 años' },
      { id: 'joven', label: 'Joven', sub: 'De 12 a 25 años' },
      { id: 'mayor', label: 'Mayor', sub: 'Más de 60 años' },
      { id: 'nino', label: 'Niño', sub: 'De 4 a 11 años' },
      { id: 'bebe', label: 'Bebé', sub: 'Hasta los 3 años' }
  ];

  const cities = [
      "Sevilla (Plaza De Armas)",
      "Mérida",
      "Madrid (Estación Sur)",
      "Málaga",
      "Granada",
      "Córdoba",
      "Huelva",
      "Cádiz",
      "Lisboa (Oriente)",
      "Faro"
  ];

  const handleCitySelect = (city, type) => {
      if (type === 'origin') {
          setOrigin(city);
          setShowOrigin(false);
      } else {
          setDestination(city);
          setShowDest(false);
      }
  };

  return (
    <div className="bg-white shadow-md p-4 flex flex-col items-center relative z-20">
      {/* Search Inputs Row */}
      <div className="flex flex-col md:flex-row items-end gap-0 w-full max-w-6xl border border-gray-200 rounded-sm">
        
        {/* Origin Custom Dropdown */}
        <div className="flex-1 p-3 border-r border-gray-200 relative group min-w-[200px]" ref={originRef}>
          <label className="text-xs text-gray-500 block mb-1">Origen</label>
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setShowOrigin(!showOrigin)}
          >
            <MapPin className="text-primary w-5 h-5 flex-shrink-0" />
            <div className="w-full text-gray-700 font-bold truncate select-none">
                {origin || "Selecciona origen"}
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${showOrigin ? 'rotate-180' : ''}`} />
          </div>
          <div className="h-0.5 bg-gray-300 w-full absolute bottom-0 left-0 group-hover:bg-primary transition-colors"></div>
          
          {/* Origin Options */}
          {showOrigin && (
              <div className="absolute top-full left-0 w-full bg-white shadow-xl border border-gray-200 mt-1 z-50 max-h-60 overflow-y-auto rounded-b animate-in fade-in zoom-in-95 duration-200">
                  {cities.map(city => (
                      <div 
                        key={city}
                        className={`p-3 hover:bg-gray-100 cursor-pointer text-sm ${origin === city ? 'bg-gray-50 text-primary font-bold' : 'text-gray-700'}`}
                        onClick={() => handleCitySelect(city, 'origin')}
                      >
                          {city}
                      </div>
                  ))}
              </div>
          )}
        </div>

        {/* Swap Icon */}
        <button 
            className="px-2 hidden md:flex items-center justify-center text-action hover:bg-gray-50 h-full self-center"
            onClick={() => {
                const temp = origin;
                setOrigin(destination);
                setDestination(temp);
            }}
        >
           <ArrowRightLeft className="w-5 h-5" />
        </button>

        {/* Destination Custom Dropdown */}
        <div className="flex-1 p-3 border-r border-gray-200 relative group min-w-[200px]" ref={destRef}>
          <label className="text-xs text-gray-500 block mb-1">Destino</label>
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setShowDest(!showDest)}
          >
            <MapPin className="text-primary w-5 h-5 flex-shrink-0" />
            <div className="w-full text-gray-700 font-bold truncate select-none">
                {destination || "Selecciona destino"}
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${showDest ? 'rotate-180' : ''}`} />
          </div>
          <div className="h-0.5 bg-gray-300 w-full absolute bottom-0 left-0 group-hover:bg-primary transition-colors"></div>

          {/* Destination Options */}
          {showDest && (
              <div className="absolute top-full left-0 w-full bg-white shadow-xl border border-gray-200 mt-1 z-50 max-h-60 overflow-y-auto rounded-b animate-in fade-in zoom-in-95 duration-200">
                  {cities.map(city => (
                      <div 
                        key={city}
                        className={`p-3 hover:bg-gray-100 cursor-pointer text-sm ${destination === city ? 'bg-gray-50 text-primary font-bold' : 'text-gray-700'}`}
                        onClick={() => handleCitySelect(city, 'dest')}
                      >
                          {city}
                      </div>
                  ))}
              </div>
          )}
        </div>

        {/* Date */}
        <div className="flex-1 p-3 border-r border-gray-200 relative group min-w-[150px]">
           <label className="text-xs text-gray-500 block mb-1">Fecha de ida</label>
           <div className="flex items-center gap-2">
             <Calendar className="text-primary w-5 h-5 flex-shrink-0" />
             <input 
               type="date" 
               value={date} 
               onChange={(e) => setDate(e.target.value)}
               className="w-full outline-none text-gray-700 font-bold bg-transparent uppercase text-sm cursor-pointer"
             />
           </div>
           <div className="h-0.5 bg-gray-300 w-full absolute bottom-0 left-0 group-hover:bg-primary transition-colors"></div>
        </div>

         {/* Return Date */}
         <div className="flex-1 p-3 border-r border-gray-200 relative group min-w-[150px]">
           <label className="text-xs text-gray-500 block mb-1">Fecha de vuelta</label>
           <div className="flex items-center gap-2">
            {!returnDate && <Calendar className="text-gray-300 w-5 h-5 flex-shrink-0" />}
             <input 
                type="text"
                placeholder="Añadir vuelta"
                onFocus={(e) => e.target.type = 'date'}
                onBlur={(e) => { if(!returnDate) e.target.type = 'text'; }}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full outline-none text-gray-400 focus:text-gray-700 font-medium bg-transparent text-sm cursor-pointer"
             />
           </div>
           <div className="h-0.5 bg-gray-300 w-full absolute bottom-0 left-0 group-hover:bg-primary transition-colors"></div>
        </div>

        {/* Passengers Dropdown Trigger */}
        <div className="flex-1 p-3 relative group min-w-[220px]" ref={passengerRef}>
           <label className="text-xs text-gray-500 block mb-1">Pasajeros</label>
           <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowPassengers(!showPassengers)}
           >
             <User className="text-primary w-5 h-5 flex-shrink-0" />
             <div className="w-full outline-none text-gray-700 font-bold bg-transparent truncate text-sm select-none">
                {getPassengerSummary()}
             </div>
             <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showPassengers ? 'rotate-180' : ''}`} />
           </div>
           <div className="h-0.5 bg-gray-300 w-full absolute bottom-0 left-0 group-hover:bg-primary transition-colors"></div>

           {/* Dropdown Content */}
           {showPassengers && (
               <div className="absolute top-full left-0 w-[300px] bg-white shadow-xl border border-gray-200 rounded-b mt-1 z-50 p-4 animate-in fade-in zoom-in-95 duration-200">
                   {categories.map((cat, index) => (
                       <div key={cat.id} className={`flex justify-between items-center py-3 ${index !== categories.length - 1 ? 'border-b border-gray-100' : ''}`}>
                           <div className="flex items-center gap-4">
                               <button 
                                    onClick={() => handlePassengerChange(cat.id, 'dec')}
                                    className={`w-8 h-8 flex items-center justify-center rounded-full text-xl ${passengers[cat.id] === 0 ? 'text-gray-300' : 'text-gray-500 hover:bg-gray-100'}`}
                                    disabled={passengers[cat.id] === 0}
                               >
                                   <Minus className="w-4 h-4" />
                               </button>
                               <span className="text-3xl font-light text-gray-700 w-6 text-center">{passengers[cat.id]}</span>
                               <button 
                                    onClick={() => handlePassengerChange(cat.id, 'inc')}
                                    className="w-8 h-8 flex items-center justify-center rounded-full text-action hover:bg-red-50 text-xl"
                               >
                                   <Plus className="w-4 h-4" />
                               </button>
                           </div>
                           <div className="text-right">
                               <div className="font-bold text-gray-800">{cat.label}</div>
                               <div className="text-xs text-gray-500">{cat.sub}</div>
                           </div>
                       </div>
                   ))}
                   
                   <button 
                        onClick={() => setShowPassengers(false)}
                        className="w-full bg-action text-white py-2 rounded font-bold mt-4 hover:bg-red-700 transition-colors"
                   >
                       Aceptar
                   </button>
               </div>
           )}
        </div>

      </div>
      
      {/* Bottom Row: Button only */}
      <div className="flex flex-col md:flex-row bg-white w-full max-w-6xl mt-4 items-center justify-end">
         <button 
            onClick={() => onSearch && onSearch({ origin, destination, date, passengers })}
            className="bg-action hover:bg-red-700 text-white font-bold py-3 px-10 rounded-sm shadow-md transition-colors mt-4 md:mt-0 w-full md:w-auto"
         >
            Buscar
         </button>
      </div>
    </div>
  );
}
