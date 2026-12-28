import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useBarishana } from '../context/BarishanaContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useBarishana();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 bg-psy-yellow text-gray-950 px-5 py-3 rounded-2xl font-bold shadow-2xl flex items-center gap-2.5 transform transition-all duration-300 text-xs sm:text-sm border border-yellow-300/60"
    >
      <CheckCircle2 className="w-5 h-5 text-gray-950 shrink-0" aria-hidden="true" />
      <span>{toastMessage}</span>
    </div>
  );
};
