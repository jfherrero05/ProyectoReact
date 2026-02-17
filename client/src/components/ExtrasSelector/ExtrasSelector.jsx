import React from 'react';
import { Briefcase, ShieldCheck, RefreshCw, Cat, Bike } from 'lucide-react';


export default function ExtrasSelector({ extras, onChange }) {

  const handleToggle = (key, price) => {
    // If already selected, remove it
    if (extras[key]) {
        const newExtras = { ...extras };
        delete newExtras[key];
        onChange(newExtras);
    } else {
        // Add it
        onChange({ ...extras, [key]: price });
    }
  };

  const extraOptions = [
      { id: 'luggage', label: '¿Llevas equipaje extra?', price: 5.00, icon: <Briefcase /> },
      { id: 'insurance', label: 'Seguro de viaje y equipaje', price: 1.00, icon: <ShieldCheck /> },
      { id: 'flex', label: 'Cambia o anula sin recargos', price: 1.00, icon: <RefreshCw /> },
      { id: 'pet', label: 'Animal de compañía', price: 9.06, icon: <Cat /> },
      { id: 'sports', label: 'Material deportivo', price: 10.00, icon: <Bike /> }
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Mejora tu viaje</h2>
      <div className="space-y-4">
        {extraOptions.map(option => (
            <div key={option.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                    <div className="text-primary w-6 h-6">{option.icon}</div>
                    <div>
                        <div className="font-bold text-gray-700">{option.label}</div>
                        <div className="text-xs text-primary underline cursor-pointer">Ver condiciones</div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="font-bold text-gray-600">
                        {option.price > 0 ? `+${option.price.toFixed(2).replace('.', ',')} €` : 'Gratis'}
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                            type="checkbox" 
                            className="sr-only peer"
                            checked={!!extras[option.id]}
                            onChange={() => handleToggle(option.id, option.price)}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
