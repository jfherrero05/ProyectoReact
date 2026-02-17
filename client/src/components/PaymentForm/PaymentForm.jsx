import React, { useState } from 'react';
// import { CreditCard, CircleDollarSign } from 'lucide-react'; // Removed unused imports

export default function PaymentForm() {
    const [method, setMethod] = useState('card');

    return (
        <div className="space-y-6">
             <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Métodos de pago</h2>
                
                <div className="space-y-4">
                    {/* Credit Card */}
                    <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'card' ? 'border-primary bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <div className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-300 bg-white">
                             {method === 'card' && <div className="w-3 h-3 bg-primary rounded-full"></div>}
                        </div>
                        <input 
                            type="radio" 
                            name="payment" 
                            className="sr-only" 
                            checked={method === 'card'} 
                            onChange={() => setMethod('card')}
                        />
                        <div className="flex-1 flex justify-between items-center">
                            <span className="font-bold text-gray-700">Tarjeta</span>
                            <div className="flex gap-2">
                                <span className="font-bold text-blue-800 text-xs border border-blue-200 px-1 rounded">VISA</span>
                                <span className="font-bold text-red-600 text-xs border border-red-200 px-1 rounded">Mastercard</span>
                            </div>
                        </div>
                    </label>

                     {/* Paypal / Other */}
                     <label className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'other' ? 'border-primary bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                         <div className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-300 bg-white">
                             {method === 'other' && <div className="w-3 h-3 bg-primary rounded-full"></div>}
                        </div>
                        <input 
                            type="radio" 
                            name="payment" 
                            className="sr-only" 
                            checked={method === 'other'} 
                            onChange={() => setMethod('other')}
                        />
                         <div className="flex-1">
                            <span className="font-bold text-gray-700">Otros métodos de pago</span>
                             <div className="text-xs text-gray-500">Paypal, Bizum, Google Pay</div>
                        </div>
                    </label>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100">
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary" />
                        <div className="text-sm text-gray-600">
                            Con sólo 1€ ayudas a la <span className="text-primary underline">colabora con la fundación integra</span>
                        </div>
                    </label>
                </div>

             </div>
        </div>
    );
}
