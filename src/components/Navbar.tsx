import React, { useState } from 'react';
import {
  Utensils,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  Menu,
  X,
  MessageCircle,
} from 'lucide-react';
import { useBarishana } from '../context/BarishanaContext';
import { RouteId } from '../types';

export const Navbar: React.FC = () => {
  const { activeRoute, navigateTo, cartCount, setIsCartModalOpen } = useBarishana();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: RouteId) => {
    navigateTo(route);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#162116]/95 backdrop-blur-md border-b border-mural-green/40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Barishana */}
          <button
            type="button"
            onClick={() => handleNav('inicio')}
            className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
          >
            <div className="bg-wood-brown border-2 border-wood-dark px-3 py-1 rounded-md shadow-inner transform -rotate-2 group-hover:rotate-0 transition duration-150">
              <span className="font-marker text-xl text-psy-yellow tracking-wider">Barishana</span>
            </div>
            <span className="hidden sm:inline font-sans text-xs tracking-wider text-gray-300 uppercase">
              Resto Bar &amp; Galería
            </span>
          </button>

          {/* Enlaces de Navegación Desktop */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              type="button"
              onClick={() => handleNav('inicio')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeRoute === 'inicio'
                  ? 'bg-mural-green/40 text-white border border-mural-green/50'
                  : 'text-gray-300 hover:bg-mural-green/20 hover:text-white'
              }`}
            >
              Inicio
            </button>

            <button
              type="button"
              onClick={() => handleNav('carta')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeRoute === 'carta'
                  ? 'bg-mural-green text-white shadow-md'
                  : 'text-gray-300 hover:bg-mural-green/30 hover:text-white'
              }`}
            >
              <Utensils className="w-4 h-4" aria-hidden="true" />
              <span>Carta Digital</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('galeria')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeRoute === 'galeria'
                  ? 'bg-frog-purple text-white shadow-md'
                  : 'text-gray-300 hover:bg-frog-purple/40 hover:text-white'
              }`}
            >
              <Palette className="w-4 h-4" aria-hidden="true" />
              <span>Galería (7)</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('arco')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                activeRoute === 'arco'
                  ? 'bg-mural-green/40 text-white border border-mural-green/50'
                  : 'text-gray-300 hover:bg-mural-green/20 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>ARCO &amp; Self</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                activeRoute === 'admin'
                  ? 'bg-yellow-400 text-gray-950 font-bold shadow-md'
                  : 'bg-psy-yellow text-gray-900 hover:bg-yellow-400'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Control Maestro</span>
            </button>
          </div>

          {/* Botón Carrito Flotante & Menú Móvil */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsCartModalOpen(true)}
              aria-label="Abrir resumen de pedido"
              className="relative bg-emerald-700 hover:bg-emerald-600 text-white px-3.5 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg transition transform active:scale-95 cursor-pointer border border-emerald-500/40"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Mi Pedido</span>
              <span
                id="cart-count"
                className="bg-psy-yellow text-gray-900 text-xs font-extrabold rounded-full h-5 w-5 flex items-center justify-center tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar navegación' : 'Abrir navegación'}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-300 hover:text-white hover:bg-mural-green/30 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil expandido */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-mural-green/30 bg-[#111a11] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('inicio')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              activeRoute === 'inicio' ? 'bg-mural-green text-white' : 'text-gray-300 hover:bg-mural-green/20'
            }`}
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => handleNav('carta')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              activeRoute === 'carta' ? 'bg-mural-green text-white' : 'text-green-300 hover:bg-mural-green/20'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Carta Digital (Food &amp; Bar)</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('galeria')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              activeRoute === 'galeria' ? 'bg-frog-purple text-white' : 'text-purple-300 hover:bg-frog-purple/20'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Galería de Arte (7 Marcos)</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('arco')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              activeRoute === 'arco' ? 'bg-mural-green text-white' : 'text-gray-300 hover:bg-mural-green/20'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>ARCO &amp; Self (Ley N° 29733)</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('admin')}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold bg-psy-yellow text-gray-950 flex items-center gap-2 mt-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Control Maestro &amp; Contabilidad</span>
          </button>
        </div>
      )}
    </nav>
  );
};
