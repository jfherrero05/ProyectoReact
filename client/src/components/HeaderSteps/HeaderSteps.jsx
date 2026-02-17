import React from 'react';
import { Bus, MapPin, Calendar, Users, CreditCard, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import './HeaderSteps.css';

const steps = [
  { id: 1, label: 'Tu viaje', icon: <Bus className="w-4 h-4" /> },
  { id: 2, label: 'Extras', icon: <MapPin className="w-4 h-4" /> }, // Example icons
  { id: 3, label: 'Datos', icon: <Users className="w-4 h-4" /> },
  { id: 4, label: 'Pago', icon: <CreditCard className="w-4 h-4" /> },
];

export default function HeaderSteps({ currentStep = 1 }) {
  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4 flex items-center justify-center space-x-2 md:space-x-8 text-sm">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className={clsx("flex items-center space-x-2", 
              step.id === currentStep ? "text-gray-900 font-bold" : "text-gray-500"
          )}>
            {step.icon}
            <span>{step.label}</span>
          </div>
          {index < steps.length - 1 && (
             <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
