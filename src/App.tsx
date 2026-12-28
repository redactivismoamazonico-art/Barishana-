import React, { useEffect } from 'react';
import { BarishanaProvider, useBarishana } from './context/BarishanaContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartModal } from './components/CartModal';
import { Toast } from './components/Toast';
import { InicioView } from './views/InicioView';
import { CartaView } from './views/CartaView';
import { GaleriaView } from './views/GaleriaView';
import { ArcoSelfView } from './views/ArcoSelfView';
import { ControlMaestroView } from './views/ControlMaestroView';
import { RouteId } from './types';

const TITLES: Record<RouteId, string> = {
  inicio: 'Barishana | Resto Bar & Galería — Iquitos, Loreto',
  carta: 'Carta Digital (Food & Bar) | Barishana',
  galeria: 'Galería de Arte (7 Espacios) | Barishana',
  arco: 'Derechos ARCO & Política Self | Barishana',
  admin: 'Control Maestro & Contabilidad | Barishana',
};

function MainAppContent() {
  const { activeRoute } = useBarishana();

  useEffect(() => {
    document.title = TITLES[activeRoute] || TITLES.inicio;
  }, [activeRoute]);

  return (
    <div className="min-h-screen flex flex-col bg-[#121a12] text-[#f3f4f6]">
      <Navbar />

      <main className="flex-1">
        {activeRoute === 'inicio' && <InicioView />}
        {activeRoute === 'carta' && <CartaView />}
        {activeRoute === 'galeria' && <GaleriaView />}
        {activeRoute === 'arco' && <ArcoSelfView />}
        {activeRoute === 'admin' && <ControlMaestroView />}
      </main>

      <Footer />
      <CartModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BarishanaProvider>
      <MainAppContent />
    </BarishanaProvider>
  );
}
