import React from 'react';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { VENUE_INFO } from '../data/defaultData';
import { useBarishana } from '../context/BarishanaContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useBarishana();

  return (
    <footer className="bg-black/70 border-t border-mural-green/30 py-10 text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left space-y-1">
          <p className="font-marker text-2xl text-psy-yellow tracking-wide">
            {VENUE_INFO.name}
          </p>
          <p className="text-xs text-gray-400 flex items-center justify-center md:justify-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-psy-yellow shrink-0" aria-hidden="true" />
            <span>{VENUE_INFO.address}</span>
          </p>
          <p className="text-xs text-gray-400 flex items-center justify-center md:justify-start gap-1.5">
            <Phone className="w-3.5 h-3.5 text-mural-green shrink-0" aria-hidden="true" />
            <span>WhatsApp de Atención: </span>
            <a
              href={`https://wa.me/${VENUE_INFO.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline font-mono"
            >
              {VENUE_INFO.whatsappDisplay}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-medium">
          <button
            type="button"
            onClick={() => navigateTo('inicio')}
            className="hover:text-psy-yellow transition cursor-pointer"
          >
            Inicio
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => navigateTo('carta')}
            className="hover:text-psy-yellow transition cursor-pointer"
          >
            Carta Digital
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => navigateTo('galeria')}
            className="hover:text-psy-yellow transition cursor-pointer"
          >
            Galería de Arte
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => navigateTo('arco')}
            className="hover:text-psy-yellow transition cursor-pointer flex items-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            ARCO &amp; Self
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => navigateTo('admin')}
            className="hover:text-psy-yellow transition cursor-pointer"
          >
            Control Maestro
          </button>
        </div>
      </div>
    </footer>
  );
};
