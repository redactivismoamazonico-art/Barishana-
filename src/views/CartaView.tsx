import React, { useState, useMemo } from 'react';
import {
  Utensils,
  Wine,
  Plus,
  Minus,
  ShoppingBag,
  Search,
  Check,
  Ban,
  Tag,
} from 'lucide-react';
import { useBarishana } from '../context/BarishanaContext';
import { MenuCategory, MenuItem } from '../types';

export const CartaView: React.FC = () => {
  const { menuData, addToCart, changeCartQty, cart, setIsCartModalOpen, cartCount, cartTotal } =
    useBarishana();

  const [activeTab, setActiveTab] = useState<MenuCategory>('food');
  const [selectedTag, setSelectedTag] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const isFood = activeTab === 'food';

  // Group items by Tag/Category to form authentic menu sections
  const currentCategoryItems = useMemo(() => {
    return menuData.filter((i) => i.category === activeTab);
  }, [menuData, activeTab]);

  const availableTags = useMemo(() => {
    const tags = Array.from(new Set(currentCategoryItems.map((i) => i.tag).filter(Boolean))) as string[];
    return ['Todos', ...tags];
  }, [currentCategoryItems]);

  // Filtered items
  const filteredItems = useMemo(() => {
    return currentCategoryItems.filter((item) => {
      if (selectedTag !== 'Todos' && item.tag !== selectedTag) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      }
      return true;
    });
  }, [currentCategoryItems, selectedTag, searchQuery]);

  // Group filtered items by tag for clean menu sheet rendering
  const groupedSections = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    filteredItems.forEach((item) => {
      const tag = item.tag || (item.category === 'food' ? 'Platillos' : 'Bebidas');
      if (!groups[tag]) groups[tag] = [];
      groups[tag].push(item);
    });
    return groups;
  }, [filteredItems]);

  return (
    <div className="view-enter max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 pb-28">
      {/* 1. Header de la Carta */}
      <div className="text-center space-y-2">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-psy-yellow">
          Calle Napo 451, Iquitos · Pedidos QR Directos
        </span>
        <h1 className="font-marker text-3xl sm:text-5xl text-white tracking-wide">
          Carta Barishana
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 max-w-lg mx-auto">
          Precios con el 18% de descuento aplicado. Toca (+) para sumar a tu orden y enviarla directamente a nuestro WhatsApp.
        </p>
      </div>

      {/* 2. Selector de Carta: Food vs Bar (Diseño estilo Starbucks/Bistro) */}
      <div className="flex rounded-2xl p-1.5 bg-[#141e15] border-2 border-white/10 shadow-xl max-w-md mx-auto">
        <button
          type="button"
          onClick={() => {
            setActiveTab('food');
            setSelectedTag('Todos');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
            isFood
              ? 'bg-mural-green text-white shadow-lg border border-psy-yellow/50'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Utensils className="w-4 h-4 text-psy-yellow" />
          <div className="text-left">
            <span className="block leading-none uppercase tracking-wider">Carta Food</span>
            <span className="text-[10px] font-normal opacity-80 hidden sm:inline">Desayunos, Pizzas &amp; Sándwiches</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('bar');
            setSelectedTag('Todos');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
            !isFood
              ? 'bg-frog-purple text-white shadow-lg border border-psy-yellow/50'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Wine className="w-4 h-4 text-psy-yellow" />
          <div className="text-left">
            <span className="block leading-none uppercase tracking-wider">Carta Bar</span>
            <span className="text-[10px] font-normal opacity-80 hidden sm:inline">Café, Jugos &amp; Cócteles</span>
          </div>
        </button>
      </div>

      {/* 3. Barra de Navegación por Categorías (Scroll horizontal para celulares) */}
      <div className="sticky top-16 z-30 bg-[#121a12]/95 backdrop-blur-md py-2.5 -mx-3 px-3 sm:mx-0 sm:px-0 border-y border-white/10">
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar no-scrollbar py-0.5">
          {availableTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer shrink-0 ${
                  active
                    ? isFood
                      ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-psy-yellow'
                      : 'bg-frog-purple text-white shadow-sm ring-1 ring-psy-yellow'
                    : 'bg-black/50 text-gray-300 hover:text-white border border-gray-700'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Buscador Rápido */}
      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isFood ? "Buscar minipizzas, desayunos, lomo..." : "Buscar café, anís, manzanilla, jugos..."}
          className="w-full bg-black/60 border border-white/15 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-psy-yellow transition"
        />
      </div>

      {/* 4. La Carta en Formato Real de Menú Móvil (Menu Sheet Layout) */}
      <div
        className={`rounded-3xl p-5 sm:p-8 border-2 shadow-2xl transition-colors duration-300 ${
          isFood
            ? 'bg-[#152417] border-mural-green/60'
            : 'bg-[#221525] border-frog-purple/60'
        }`}
      >
        {/* Cabecera del Documento de Carta */}
        <div className="text-center pb-6 mb-6 border-b border-white/10 space-y-1">
          <span className="font-marker text-2xl text-psy-yellow tracking-wider">
            {isFood ? 'Carta de Comiditas & Desayunos' : 'Carta de Cafetería & Bar'}
          </span>
          <p className="text-xs text-gray-300">
            {isFood
              ? 'Minipizzas a la piedra · Desayunos campesinos · Sándwiches artesanales'
              : 'Café de especialidad · Infusiones digestivas · Jugos de mercado · Coctelería'}
          </p>
        </div>

        {Object.keys(groupedSections).length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm">
            No encontramos platos o bebidas para esta búsqueda.
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedSections).map(([sectionTitle, items]) => (
              <section key={sectionTitle} className="space-y-3">
                {/* Título de la sección como en carta de restaurante */}
                <div className="flex items-center gap-2 pb-1.5 border-b border-white/15">
                  <Tag className="w-3.5 h-3.5 text-psy-yellow" />
                  <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-white">
                    {sectionTitle}
                  </h2>
                </div>

                {/* Lista de Platillos (Auténtico menú de restaurante, ultra legible en celular) */}
                <div className="divide-y divide-white/10">
                  {items.map((item) => {
                    const inCart = cart.find((c) => c.productId === item.id);
                    const qty = inCart ? inCart.quantity : 0;

                    return (
                      <div
                        key={item.id}
                        className={`py-3.5 sm:py-4 flex items-start justify-between gap-3 sm:gap-4 transition hover:bg-white/[0.02] rounded-lg px-1 ${
                          !item.available ? 'opacity-50 grayscale' : ''
                        }`}
                      >
                        {/* Información del Plato */}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-baseline justify-between gap-2 pr-1">
                            <span className="font-bold text-sm sm:text-base text-white leading-tight">
                              {item.name}
                            </span>
                            <span className="font-mono font-extrabold text-psy-yellow text-sm sm:text-base whitespace-nowrap ml-2">
                              S/ {Number(item.price).toFixed(2)}
                            </span>
                          </div>

                          <p className="text-xs text-gray-300 leading-relaxed text-pretty pr-2">
                            {item.desc}
                          </p>

                          {/* Foto miniatura opcional si existe */}
                          {item.image && (
                            <div className="pt-1.5 flex items-center gap-2">
                              <span className="text-[10px] text-gray-400 font-mono">Presentación de la casa</span>
                            </div>
                          )}
                        </div>

                        {/* Control de Pedido (Compacto y fácil de usar con el pulgar) */}
                        <div className="shrink-0 self-center">
                          {!item.available ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-400 bg-gray-800/80 px-2.5 py-1 rounded-full">
                              <Ban className="w-3 h-3" />
                              Agotado
                            </span>
                          ) : qty > 0 ? (
                            <div className="flex items-center bg-black/70 border border-psy-yellow/70 rounded-full p-1 shadow-md">
                              <button
                                type="button"
                                onClick={() => changeCartQty(item.id, -1)}
                                className="w-7 h-7 rounded-full bg-gray-800 hover:bg-red-700 text-white flex items-center justify-center cursor-pointer transition active:scale-90"
                                aria-label={`Quitar uno de ${item.name}`}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-bold text-xs text-white px-2 font-mono tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => changeCartQty(item.id, 1)}
                                className="w-7 h-7 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center cursor-pointer transition active:scale-90"
                                aria-label={`Sumar uno de ${item.name}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(item.id)}
                              className="px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow active:scale-95 border border-emerald-500/40"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Agregar</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* 5. Barra Inferior Flotante Móvil para Ver Pedido y Total */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => setIsCartModalOpen(true)}
            className="w-full bg-[#182619] border-2 border-psy-yellow rounded-2xl p-3.5 shadow-2xl flex items-center justify-between text-white transition transform active:scale-98 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-psy-yellow text-gray-950 font-extrabold text-xs flex items-center justify-center font-mono">
                {cartCount}
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-gray-200">Mi Orden Actual</span>
                <span className="text-[11px] text-gray-400">Toca para enviar por WhatsApp</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-base font-extrabold text-psy-yellow">
                S/ {cartTotal.toFixed(2)}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1 shadow">
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Pedir</span>
              </span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
