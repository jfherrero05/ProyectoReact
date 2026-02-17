import React from 'react';

export default function PassengerForm({ passengers, passengerData, setPassengerData }) {
    
    // Helper to generate passenger list (e.g. [ {type: 'Adulto', index: 1}, {type: 'Joven', index: 1} ])
    const getPassengerList = () => {
        let list = [];
        Object.entries(passengers).forEach(([type, count]) => {
            for(let i=1; i<=count; i++) {
                list.push({ type: type.charAt(0).toUpperCase() + type.slice(1), index: i, id: `${type}-${i}` });
            }
        });
        return list;
    };

    const passengerList = getPassengerList();

    const handleChange = (id, field, value) => {
        setPassengerData(prev => ({
            ...prev,
            [id]: { ...prev[id], [field]: value }
        }));
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Datos de los pasajeros</h2>
            
            {passengerList.map((p) => (
                <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                        <h3 className="font-bold text-gray-700">Datos del viajero</h3>
                        <span className="text-sm font-semibold text-gray-500">{p.type} {p.index}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre*</label>
                            <input 
                                type="text"
                                className="w-full border-b border-gray-300 focus:border-primary outline-none py-2 text-gray-700"
                                placeholder="Nombre"
                                value={passengerData[p.id]?.name || ''}
                                onChange={(e) => handleChange(p.id, 'name', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Apellidos*</label>
                            <input 
                                type="text"
                                className="w-full border-b border-gray-300 focus:border-primary outline-none py-2 text-gray-700"
                                placeholder="Apellidos"
                                value={passengerData[p.id]?.surname || ''}
                                onChange={(e) => handleChange(p.id, 'surname', e.target.value)}
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Documento*</label>
                            <div className="flex gap-2">
                                <select className="border-b border-gray-300 focus:border-primary outline-none py-2 text-gray-700 bg-transparent">
                                    <option>DNI español</option>
                                    <option>Pasaporte</option>
                                    <option>NIE</option>
                                </select>
                                <input 
                                    type="text"
                                    className="w-full border-b border-gray-300 focus:border-primary outline-none py-2 text-gray-700"
                                    placeholder="Número de documento"
                                    value={passengerData[p.id]?.dni || ''}
                                    onChange={(e) => handleChange(p.id, 'dni', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mt-6">
                 <div className="border-b border-gray-100 pb-4 mb-4">
                    <h3 className="font-bold text-gray-700">Datos de contacto</h3>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email*</label>
                        <input 
                            type="email"
                            className="w-full border-b border-gray-300 focus:border-primary outline-none py-2 text-gray-700"
                            placeholder="ejemplo@email.com"
                            onChange={(e) => handleChange('contact', 'email', e.target.value)}
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono móvil*</label>
                         <div className="flex gap-2">
                             <div className="flex items-center gap-1 border-b border-gray-300 py-2">
                                <span>🇪🇸 +34</span>
                             </div>
                             <input 
                                type="tel"
                                className="w-full border-b border-gray-300 focus:border-primary outline-none py-2 text-gray-700"
                                placeholder="Teléfono móvil"
                                onChange={(e) => handleChange('contact', 'phone', e.target.value)}
                            />
                         </div>
                     </div>
                 </div>
            </div>
        </div>
    );
}
