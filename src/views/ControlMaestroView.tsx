import React, { useState } from 'react';
import {
  SlidersHorizontal,
  RotateCcw,
  CheckCircle2,
  Clock,
  Trash2,
  Plus,
  Edit3,
  X,
  DollarSign,
  FileText,
  Search,
  Check,
  Ban,
  Palette,
  Image as ImageIcon,
  MapPin,
  Ruler,
} from 'lucide-react';
import { useBarishana } from '../context/BarishanaContext';
import { GalleryFrame, MenuCategory, MenuItem } from '../types';

export const ControlMaestroView: React.FC = () => {
  const {
    menuData,
    updateMenuItem,
    addMenuItem,
    deleteMenuItem,
    resetDefaultMenu,
    galleryFrames,
    addGalleryFrame,
    updateGalleryFrame,
    deleteGalleryFrame,
    resetDefaultGallery,
    orders,
    toggleOrderPaid,
    deleteOrder,
    totalPaidRevenue,
    showToast,
  } = useBarishana();

  // Active Tab in Control Maestro: 'menu' | 'galeria' | 'pedidos'
  const [activeAdminTab, setActiveAdminTab] = useState<'menu' | 'galeria' | 'pedidos'>('menu');

  // ==================== CARTA MODALS & STATES ====================
  const [isAddMenuModalOpen, setIsAddMenuModalOpen] = useState(false);
  const [newMenuName, setNewMenuName] = useState('');
  const [newMenuCat, setNewMenuCat] = useState<MenuCategory>('food');
  const [newMenuPrice, setNewMenuPrice] = useState('14.00');
  const [newMenuDesc, setNewMenuDesc] = useState('');
  const [newMenuTag, setNewMenuTag] = useState('Minipizzas');
  const [newMenuAgotado, setNewMenuAgotado] = useState(false);

  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);

  const [filterMenuCat, setFilterMenuCat] = useState<'all' | MenuCategory>('all');
  const [filterMenuSearch, setFilterMenuSearch] = useState('');

  // ==================== GALERÍA MODALS & STATES ====================
  const [isAddGalleryModalOpen, setIsAddGalleryModalOpen] = useState(false);
  const [newFrameTitle, setNewFrameTitle] = useState('');
  const [newFrameSize, setNewFrameSize] = useState('Mediano (50x70 cm)');
  const [newFrameArea, setNewFrameArea] = useState('Salón Principal');
  const [newFrameDesc, setNewFrameDesc] = useState('');
  const [newFramePrice, setNewFramePrice] = useState('180.00');
  const [newFrameImage, setNewFrameImage] = useState('/assets/aistudio/1798482257549_a4fceef3.jpg');
  const [newFrameOcupado, setNewFrameOcupado] = useState(false);

  const [editingGalleryFrame, setEditingGalleryFrame] = useState<GalleryFrame | null>(null);
  const [filterGallerySearch, setFilterGallerySearch] = useState('');

  // ==================== PEDIDOS STATES ====================
  const [orderFilter, setOrderFilter] = useState<'all' | 'pagado' | 'pendiente'>('all');

  // ---------- CARTA HANDLERS ----------
  const handleOpenAddMenuModal = () => {
    setNewMenuName('');
    setNewMenuCat('food');
    setNewMenuPrice('14.00');
    setNewMenuDesc('');
    setNewMenuTag('Minipizzas');
    setNewMenuAgotado(false);
    setIsAddMenuModalOpen(true);
  };

  const handleCreateMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName.trim()) {
      showToast('Ingresa el nombre del platillo o bebida');
      return;
    }
    const cleanPrice = parseFloat(newMenuPrice);
    const item: MenuItem = {
      id: `${newMenuCat[0]}-${Date.now()}`,
      category: newMenuCat,
      name: newMenuName.trim(),
      desc: newMenuDesc.trim() || 'Preparación artesanal de la casa.',
      price: isNaN(cleanPrice) || cleanPrice <= 0 ? 12 : cleanPrice,
      available: !newMenuAgotado,
      tag: newMenuTag.trim() || (newMenuCat === 'food' ? 'Especialidades' : 'Cafetería & Bar'),
    };
    addMenuItem(item);
    setIsAddMenuModalOpen(false);
  };

  const handleOpenEditMenuModal = (item: MenuItem) => {
    setEditingMenuItem({ ...item });
  };

  const handleSaveEditMenuModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMenuItem) return;
    if (!editingMenuItem.name.trim()) {
      showToast('El platillo debe tener un nombre');
      return;
    }
    updateMenuItem(editingMenuItem.id, {
      name: editingMenuItem.name.trim(),
      category: editingMenuItem.category,
      price: Number(editingMenuItem.price) || 0,
      desc: editingMenuItem.desc.trim(),
      tag: editingMenuItem.tag?.trim() || 'General',
      available: editingMenuItem.available,
    });
    setEditingMenuItem(null);
  };

  const handleDeleteMenuWithPrompt = (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar "${name}" de la carta?`)) {
      deleteMenuItem(id);
    }
  };

  // Toggle Agotado directo desde la casilla de la fila
  const handleToggleAgotado = (item: MenuItem) => {
    const nextAvailable = !item.available;
    updateMenuItem(item.id, { available: nextAvailable });
    showToast(
      nextAvailable
        ? `"${item.name}" marcado como DISPONIBLE`
        : `"${item.name}" declarado como AGOTADO`
    );
  };

  // ---------- GALERÍA HANDLERS ----------
  const handleOpenAddGalleryModal = () => {
    const nextId =
      galleryFrames.length > 0 ? Math.max(...galleryFrames.map((f) => f.id)) + 1 : 1;
    setNewFrameTitle(`Marco #${nextId} - Nuevo Espacio`);
    setNewFrameSize('Mediano (50x70 cm)');
    setNewFrameArea('Salón Principal');
    setNewFrameDesc('Espacio de exposición con iluminación puntual en el local.');
    setNewFramePrice('180.00');
    setNewFrameImage('/assets/aistudio/1798482257549_a4fceef3.jpg');
    setNewFrameOcupado(false);
    setIsAddGalleryModalOpen(true);
  };

  const handleCreateGalleryFrame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFrameTitle.trim()) {
      showToast('Ingresa el nombre o identificación del marco');
      return;
    }
    const nextId =
      galleryFrames.length > 0 ? Math.max(...galleryFrames.map((f) => f.id)) + 1 : 1;
    const cleanPrice = parseFloat(newFramePrice);
    const frame: GalleryFrame = {
      id: nextId,
      title: newFrameTitle.trim(),
      size: newFrameSize.trim() || 'Mediano',
      wallArea: newFrameArea.trim() || 'Salón Principal',
      desc: newFrameDesc.trim() || 'Espacio para exhibición y venta de obras artísticas.',
      defaultPrice: isNaN(cleanPrice) ? 150 : cleanPrice,
      image: newFrameImage.trim() || undefined,
      status: newFrameOcupado ? 'ocupado' : 'disponible',
    };
    addGalleryFrame(frame);
    setIsAddGalleryModalOpen(false);
  };

  const handleOpenEditGalleryModal = (frame: GalleryFrame) => {
    setEditingGalleryFrame({ ...frame });
  };

  const handleSaveEditGalleryModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGalleryFrame) return;
    if (!editingGalleryFrame.title.trim()) {
      showToast('El marco debe tener un título');
      return;
    }
    updateGalleryFrame(editingGalleryFrame.id, {
      title: editingGalleryFrame.title.trim(),
      size: editingGalleryFrame.size.trim(),
      wallArea: editingGalleryFrame.wallArea.trim(),
      desc: editingGalleryFrame.desc.trim(),
      defaultPrice: Number(editingGalleryFrame.defaultPrice) || 150,
      status: editingGalleryFrame.status || 'disponible',
      image: editingGalleryFrame.image,
    });
    setEditingGalleryFrame(null);
  };

  const handleDeleteGalleryWithPrompt = (id: number, title: string) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el "${title}" de la galería?`)) {
      deleteGalleryFrame(id);
    }
  };

  const handleToggleFrameOcupado = (frame: GalleryFrame) => {
    const isNowOcupado = frame.status !== 'ocupado';
    updateGalleryFrame(frame.id, { status: isNowOcupado ? 'ocupado' : 'disponible' });
    showToast(
      isNowOcupado
        ? `"${frame.title}" marcado como OCUPADO`
        : `"${frame.title}" marcado como DISPONIBLE`
    );
  };

  // Filtered lists
  const visibleMenuItems = menuData.filter((item) => {
    if (filterMenuCat !== 'all' && item.category !== filterMenuCat) return false;
    if (filterMenuSearch.trim()) {
      const q = filterMenuSearch.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const visibleGalleryFrames = galleryFrames.filter((frame) => {
    if (filterGallerySearch.trim()) {
      const q = filterGallerySearch.toLowerCase();
      return (
        frame.title.toLowerCase().includes(q) ||
        frame.desc.toLowerCase().includes(q) ||
        frame.wallArea.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const visibleOrders = orders.filter((o) => {
    if (orderFilter === 'pagado') return o.paid;
    if (orderFilter === 'pendiente') return !o.paid;
    return true;
  });

  return (
    <div className="view-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div className="bg-[#151c16] border-2 border-psy-yellow/80 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        {/* Cabecera Principal */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-700">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-psy-yellow text-gray-950 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Panel de Administración Local
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Control Maestro Barishana
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-2xl">
              Administración unificada en tiempo real para <strong>Carta &amp; Menú</strong>, <strong>Galería de Arte</strong> y <strong>Contabilidad</strong>. Listo para despliegue en GitHub y Cloudflare Pages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeAdminTab === 'menu' && (
              <button
                type="button"
                onClick={handleOpenAddMenuModal}
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 transition cursor-pointer shadow-lg active:scale-95 border border-emerald-400/40"
              >
                <Plus className="w-5 h-5 text-psy-yellow" />
                <span>+ Añadir Nuevo Platillo</span>
              </button>
            )}

            {activeAdminTab === 'galeria' && (
              <button
                type="button"
                onClick={handleOpenAddGalleryModal}
                className="px-5 py-3 rounded-xl bg-frog-purple hover:bg-purple-600 text-white font-extrabold text-sm flex items-center gap-2 transition cursor-pointer shadow-lg active:scale-95 border border-purple-400/40"
              >
                <Plus className="w-5 h-5 text-psy-yellow" />
                <span>+ Añadir Nuevo Espacio / Marco</span>
              </button>
            )}

            {activeAdminTab === 'menu' ? (
              <button
                type="button"
                onClick={resetDefaultMenu}
                className="px-4 py-3 rounded-xl bg-red-600/20 hover:bg-red-600/40 text-red-300 border border-red-500/40 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar Carta</span>
              </button>
            ) : activeAdminTab === 'galeria' ? (
              <button
                type="button"
                onClick={resetDefaultGallery}
                className="px-4 py-3 rounded-xl bg-red-600/20 hover:bg-red-600/40 text-red-300 border border-red-500/40 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar Galería</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Pestañas de Navegación del Control Maestro */}
        <div className="flex border-b border-gray-700 gap-2 overflow-x-auto custom-scrollbar">
          <button
            type="button"
            onClick={() => setActiveAdminTab('menu')}
            className={`pb-3 px-4 font-extrabold text-sm border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeAdminTab === 'menu'
                ? 'border-psy-yellow text-psy-yellow'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Carta &amp; Menú ({menuData.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab('galeria')}
            className={`pb-3 px-4 font-extrabold text-sm border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeAdminTab === 'galeria'
                ? 'border-frog-purple text-purple-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Galería de Arte ({galleryFrames.length} marcos)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAdminTab('pedidos')}
            className={`pb-3 px-4 font-extrabold text-sm border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeAdminTab === 'pedidos'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Contabilidad de Pedidos ({orders.length})</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* PESTAÑA 1: CARTA & MENÚ (CON CASILLA AGOTADO)            */}
        {/* ======================================================== */}
        {activeAdminTab === 'menu' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>Platos y Bebidas en la Carta ({menuData.length})</span>
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Marca la casilla <strong>Agotado</strong> en la fila para inhabilitar el plato o desmárcala para volver a ofrecerlo.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex rounded-lg border border-gray-700 overflow-hidden bg-black/40 text-xs">
                  <button
                    type="button"
                    onClick={() => setFilterMenuCat('all')}
                    className={`px-3 py-1.5 font-semibold transition cursor-pointer ${
                      filterMenuCat === 'all'
                        ? 'bg-psy-yellow text-gray-950 font-bold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Todos ({menuData.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMenuCat('food')}
                    className={`px-3 py-1.5 font-semibold transition cursor-pointer ${
                      filterMenuCat === 'food'
                        ? 'bg-mural-green text-white font-bold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Food ({menuData.filter((m) => m.category === 'food').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMenuCat('bar')}
                    className={`px-3 py-1.5 font-semibold transition cursor-pointer ${
                      filterMenuCat === 'bar'
                        ? 'bg-frog-purple text-white font-bold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Bar ({menuData.filter((m) => m.category === 'bar').length})
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={filterMenuSearch}
                    onChange={(e) => setFilterMenuSearch(e.target.value)}
                    placeholder="Buscar plato o bebida..."
                    className="bg-black/50 border border-gray-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-psy-yellow w-44"
                  />
                </div>
              </div>
            </div>

            {/* TABLA LISTA DE PLATILLOS */}
            <div className="overflow-x-auto custom-scrollbar bg-black/50 rounded-2xl border border-gray-700 shadow-inner">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1e2a20] text-gray-300 uppercase text-xs tracking-wider border-b border-gray-700">
                  <tr>
                    <th className="p-3.5">Categoría</th>
                    <th className="p-3.5">Platillo / Bebida</th>
                    <th className="p-3.5">Sección</th>
                    <th className="p-3.5">Precio (S/)</th>
                    {/* CASILLA REQUERIDA DE AGOTADO EN LA FILA */}
                    <th className="p-3.5 text-center">
                      <span className="block font-bold text-psy-yellow">Casilla Agotado</span>
                      <span className="text-[10px] text-gray-400 font-normal">Marcar / Desmarcar</span>
                    </th>
                    <th className="p-3.5 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 text-xs">
                  {visibleMenuItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-400">
                        No se encontraron platillos o bebidas con este filtro.
                      </td>
                    </tr>
                  ) : (
                    visibleMenuItems.map((item) => {
                      const isAgotado = !item.available;

                      return (
                        <tr
                          key={item.id}
                          className={`hover:bg-white/[0.03] transition ${
                            isAgotado ? 'bg-red-950/20' : ''
                          }`}
                        >
                          {/* Categoría Badge */}
                          <td className="p-3.5 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase ${
                                item.category === 'food'
                                  ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-600/40'
                                  : 'bg-purple-900/80 text-purple-300 border border-purple-600/40'
                              }`}
                            >
                              {item.category === 'food' ? 'Food' : 'Bar'}
                            </span>
                          </td>

                          {/* Nombre y descripción */}
                          <td className="p-3.5 max-w-xs">
                            <div className="font-bold text-white text-sm leading-snug flex items-center gap-2">
                              <span>{item.name}</span>
                              {isAgotado && (
                                <span className="text-[10px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                  Agotado
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-gray-400 truncate mt-0.5">
                              {item.desc}
                            </div>
                          </td>

                          {/* Sección Tag */}
                          <td className="p-3.5 whitespace-nowrap text-gray-300">
                            <span className="bg-gray-800/80 border border-gray-700 px-2.5 py-1 rounded text-[11px]">
                              {item.tag || 'General'}
                            </span>
                          </td>

                          {/* Precio */}
                          <td className="p-3.5 whitespace-nowrap font-mono font-extrabold text-psy-yellow text-sm">
                            S/ {Number(item.price).toFixed(2)}
                          </td>

                          {/* CASILLA EN LA FILA: DECLARAR COMO AGOTADO Y DESMARCAR */}
                          <td className="p-3.5 text-center whitespace-nowrap">
                            <label className="inline-flex items-center gap-2 bg-black/60 border border-gray-700 px-3 py-1.5 rounded-xl cursor-pointer hover:border-gray-500 transition">
                              <input
                                type="checkbox"
                                checked={isAgotado}
                                onChange={() => handleToggleAgotado(item)}
                                className="w-4 h-4 accent-red-500 rounded cursor-pointer"
                              />
                              <span
                                className={`text-xs font-bold ${
                                  isAgotado ? 'text-red-400' : 'text-gray-300'
                                }`}
                              >
                                {isAgotado ? 'Agotado (Marcado)' : 'Disponible'}
                              </span>
                            </label>
                          </td>

                          {/* Acciones: Modificar y Borrar */}
                          <td className="p-3.5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenEditMenuModal(item)}
                                className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-psy-yellow hover:text-gray-950 text-gray-200 border border-gray-600 font-bold text-xs inline-flex items-center gap-1 transition cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Modificar</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteMenuWithPrompt(item.id, item.name)}
                                aria-label={`Borrar ${item.name}`}
                                className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-800 text-gray-400 hover:text-white border border-gray-700 transition cursor-pointer"
                                title="Borrar platillo"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ======================================================== */}
        {/* PESTAÑA 2: CONTROL MAESTRO DE GALERÍA (NUEVO)            */}
        {/* ======================================================== */}
        {activeAdminTab === 'galeria' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-purple-300 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-psy-yellow" />
                  <span>Control Maestro de la Galería ({galleryFrames.length} espacios)</span>
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Gestiona los marcos de exposición, modifica sus medidas, asigna precios base, o declara espacios como Ocupados / Disponibles.
                </p>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filterGallerySearch}
                  onChange={(e) => setFilterGallerySearch(e.target.value)}
                  placeholder="Buscar marco o ubicación..."
                  className="bg-black/50 border border-gray-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-psy-yellow w-52"
                />
              </div>
            </div>

            {/* TABLA LISTA DE ESPACIOS DE GALERÍA */}
            <div className="overflow-x-auto custom-scrollbar bg-black/50 rounded-2xl border border-gray-700 shadow-inner">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#241727] text-gray-300 uppercase text-xs tracking-wider border-b border-gray-700">
                  <tr>
                    <th className="p-3.5">Vista / Foto</th>
                    <th className="p-3.5">Identificación del Marco</th>
                    <th className="p-3.5">Área / Pared</th>
                    <th className="p-3.5">Tamaño</th>
                    <th className="p-3.5">Precio Base</th>
                    <th className="p-3.5 text-center">
                      <span className="block font-bold text-psy-yellow">Casilla Ocupado</span>
                      <span className="text-[10px] text-gray-400 font-normal">Marcar / Desmarcar</span>
                    </th>
                    <th className="p-3.5 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 text-xs">
                  {visibleGalleryFrames.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-gray-400">
                        No hay marcos de exposición con este filtro.
                      </td>
                    </tr>
                  ) : (
                    visibleGalleryFrames.map((frame) => {
                      const isOcupado = frame.status === 'ocupado';

                      return (
                        <tr
                          key={frame.id}
                          className={`hover:bg-white/[0.03] transition ${
                            isOcupado ? 'bg-purple-950/20' : ''
                          }`}
                        >
                          {/* Miniatura */}
                          <td className="p-3.5 whitespace-nowrap">
                            <div className="w-14 h-11 rounded-lg overflow-hidden bg-black border border-gray-700">
                              {frame.image ? (
                                <img
                                  src={frame.image}
                                  alt={frame.title}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-500">
                                  <ImageIcon className="w-4 h-4" />
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Título & Detalle */}
                          <td className="p-3.5 max-w-xs">
                            <div className="font-bold text-white text-sm leading-snug">
                              {frame.title}
                            </div>
                            <div className="text-[11px] text-gray-400 truncate mt-0.5">
                              {frame.desc}
                            </div>
                          </td>

                          {/* Área */}
                          <td className="p-3.5 whitespace-nowrap text-gray-300">
                            <span className="bg-gray-800/80 border border-gray-700 px-2.5 py-1 rounded text-[11px] flex items-center gap-1 w-fit">
                              <MapPin className="w-3 h-3 text-psy-yellow" />
                              {frame.wallArea}
                            </span>
                          </td>

                          {/* Tamaño */}
                          <td className="p-3.5 whitespace-nowrap text-gray-300 font-mono text-[11px]">
                            {frame.size}
                          </td>

                          {/* Precio Base */}
                          <td className="p-3.5 whitespace-nowrap font-mono font-extrabold text-psy-yellow text-sm">
                            S/ {Number(frame.defaultPrice || 150).toFixed(2)}
                          </td>

                          {/* CASILLA EN LA FILA: DECLARAR COMO OCUPADO / DESMARCAR */}
                          <td className="p-3.5 text-center whitespace-nowrap">
                            <label className="inline-flex items-center gap-2 bg-black/60 border border-gray-700 px-3 py-1.5 rounded-xl cursor-pointer hover:border-gray-500 transition">
                              <input
                                type="checkbox"
                                checked={isOcupado}
                                onChange={() => handleToggleFrameOcupado(frame)}
                                className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
                              />
                              <span
                                className={`text-xs font-bold ${
                                  isOcupado ? 'text-purple-300' : 'text-emerald-400'
                                }`}
                              >
                                {isOcupado ? 'Ocupado' : 'Disponible'}
                              </span>
                            </label>
                          </td>

                          {/* Acciones: Modificar y Borrar */}
                          <td className="p-3.5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleOpenEditGalleryModal(frame)}
                                className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-frog-purple hover:text-white text-gray-200 border border-gray-600 font-bold text-xs inline-flex items-center gap-1 transition cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Modificar</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteGalleryWithPrompt(frame.id, frame.title)}
                                aria-label={`Borrar ${frame.title}`}
                                className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-800 text-gray-400 hover:text-white border border-gray-700 transition cursor-pointer"
                                title="Borrar marco"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ======================================================== */}
        {/* PESTAÑA 3: CONTABILIDAD DE PEDIDOS EN LISTA CORRIDA      */}
        {/* ======================================================== */}
        {activeAdminTab === 'pedidos' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-400" />
                  <span>Lista Contable de Pedidos ({orders.length} registrados)</span>
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Visualización consolidada en lista corrida (sin recuadros aislados) con estado de pago y confirmación en barra.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex rounded-lg border border-gray-700 overflow-hidden bg-black/40 text-xs">
                  <button
                    type="button"
                    onClick={() => setOrderFilter('all')}
                    className={`px-3 py-1.5 font-semibold transition cursor-pointer ${
                      orderFilter === 'all'
                        ? 'bg-emerald-700 text-white font-bold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Todos ({orders.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderFilter('pendiente')}
                    className={`px-3 py-1.5 font-semibold transition cursor-pointer ${
                      orderFilter === 'pendiente'
                        ? 'bg-yellow-600 text-gray-950 font-bold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Pendientes ({orders.filter((o) => !o.paid).length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderFilter('pagado')}
                    className={`px-3 py-1.5 font-semibold transition cursor-pointer ${
                      orderFilter === 'pagado'
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Pagados ({orders.filter((o) => o.paid).length})
                  </button>
                </div>

                <div className="bg-emerald-950/80 border border-emerald-500/50 px-4 py-2 rounded-xl text-xs sm:text-sm text-gray-200 shadow-md">
                  Total Confirmado Pagado:{' '}
                  <span className="font-extrabold text-emerald-300 text-base sm:text-lg font-mono ml-1 tabular-nums">
                    S/ {totalPaidRevenue.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* TABLA LISTA ESTRUCTURADA DE PEDIDOS */}
            <div className="overflow-x-auto custom-scrollbar bg-black/50 rounded-2xl border border-gray-700 shadow-inner">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1e2a20] text-gray-300 uppercase text-xs tracking-wider border-b border-gray-700">
                  <tr>
                    <th className="p-3.5">N° Serie de Pedido</th>
                    <th className="p-3.5">Fecha &amp; Hora</th>
                    <th className="p-3.5">Mesa / Sala</th>
                    <th className="p-3.5">Detalle de Productos</th>
                    <th className="p-3.5">Monto Total</th>
                    <th className="p-3.5">Estado Contable</th>
                    <th className="p-3.5 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 text-xs">
                  {visibleOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-gray-400">
                        No hay pedidos registrados para este filtro.
                      </td>
                    </tr>
                  ) : (
                    visibleOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-white/[0.03] transition">
                        {/* N° Serie */}
                        <td className="p-3.5 font-mono text-psy-yellow font-bold whitespace-nowrap">
                          {ord.serial}
                        </td>

                        {/* Fecha */}
                        <td className="p-3.5 text-gray-400 whitespace-nowrap tabular-nums">
                          {ord.date}
                        </td>

                        {/* Mesa */}
                        <td className="p-3.5 whitespace-nowrap">
                          <span className="bg-gray-800 px-2.5 py-1 rounded-md text-white font-semibold text-xs border border-gray-700">
                            {ord.table || 'Mesa 1'}
                          </span>
                        </td>

                        {/* Detalle */}
                        <td className="p-3.5 max-w-sm">
                          <div className="text-gray-200 font-medium leading-relaxed">
                            {ord.detail}
                          </div>
                          {ord.notes && (
                            <div className="text-[11px] text-psy-yellow italic mt-0.5">
                              Indicación: {ord.notes}
                            </div>
                          )}
                        </td>

                        {/* Monto Total */}
                        <td className="p-3.5 font-mono font-extrabold text-white text-sm whitespace-nowrap tabular-nums">
                          S/ {Number(ord.total).toFixed(2)}
                        </td>

                        {/* Estado */}
                        <td className="p-3.5 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase inline-flex items-center gap-1.5 ${
                              ord.paid
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60 shadow-xs'
                                : 'bg-yellow-950 text-yellow-300 border border-yellow-500/60 shadow-xs'
                            }`}
                          >
                            {ord.paid ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                PAGADO
                              </>
                            ) : (
                              <>
                                <Clock className="w-3.5 h-3.5 text-yellow-400" />
                                PENDIENTE
                              </>
                            )}
                          </span>
                        </td>

                        {/* Acción */}
                        <td className="p-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleOrderPaid(ord.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shadow-xs ${
                                ord.paid
                                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
                                  : 'bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-400/40'
                              }`}
                            >
                              {ord.paid ? 'Marcar Pendiente' : 'Confirmar Pago'}
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteOrder(ord.id)}
                              aria-label={`Eliminar pedido ${ord.serial}`}
                              className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-800 text-gray-400 hover:text-white border border-gray-700 transition cursor-pointer"
                              title="Eliminar pedido"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: AÑADIR NUEVO PLATILLO                           */}
      {/* ======================================================== */}
      {isAddMenuModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#182418] border-2 border-emerald-500/80 rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-psy-yellow" />
                <span>Añadir Nuevo Platillo a la Carta</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddMenuModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMenuItem} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Nombre del Platillo / Bebida *
                </label>
                <input
                  type="text"
                  value={newMenuName}
                  onChange={(e) => setNewMenuName(e.target.value)}
                  placeholder="Ej. Minipizza de Cecina y Plátano"
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Carta / Categoría *
                  </label>
                  <select
                    value={newMenuCat}
                    onChange={(e) => setNewMenuCat(e.target.value as MenuCategory)}
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  >
                    <option value="food">Carta Food (Comida)</option>
                    <option value="bar">Carta Bar (Bebidas)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Precio en Soles (S/) *
                  </label>
                  <input
                    type="number"
                    step="0.10"
                    value={newMenuPrice}
                    onChange={(e) => setNewMenuPrice(e.target.value)}
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-psy-yellow font-mono font-bold focus:outline-none focus:border-psy-yellow tabular-nums"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Sección / Etiqueta (Ej. Minipizzas, Desayunos, Cafetería...)
                </label>
                <input
                  type="text"
                  value={newMenuTag}
                  onChange={(e) => setNewMenuTag(e.target.value)}
                  placeholder="Ej. Minipizzas"
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Descripción e Ingredientes
                </label>
                <textarea
                  rows={2}
                  value={newMenuDesc}
                  onChange={(e) => setNewMenuDesc(e.target.value)}
                  placeholder="Ingredientes y detalles del platillo..."
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow resize-none"
                />
              </div>

              {/* Casilla Agotado dentro del modal de añadir */}
              <div className="bg-black/50 p-3 rounded-xl border border-gray-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newMenuAgotado}
                    onChange={(e) => setNewMenuAgotado(e.target.checked)}
                    className="w-4 h-4 accent-red-500 rounded"
                  />
                  <span className="text-xs font-semibold text-gray-200">
                    Declarar inmediatamente como Agotado
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddMenuModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-gray-800 text-gray-300 text-xs font-semibold hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg transition active:scale-95"
                >
                  Guardar en la Carta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: MODIFICAR PLATILLO (CON CASILLA AGOTADO DENTRO)  */}
      {/* ======================================================== */}
      {editingMenuItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#182418] border-2 border-psy-yellow rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-psy-yellow" />
                <span>Modificar Platillo / Bebida</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingMenuItem(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditMenuModal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Nombre del Platillo *
                </label>
                <input
                  type="text"
                  value={editingMenuItem.name}
                  onChange={(e) =>
                    setEditingMenuItem({ ...editingMenuItem, name: e.target.value })
                  }
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Carta / Categoría
                  </label>
                  <select
                    value={editingMenuItem.category}
                    onChange={(e) =>
                      setEditingMenuItem({
                        ...editingMenuItem,
                        category: e.target.value as MenuCategory,
                      })
                    }
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  >
                    <option value="food">Carta Food</option>
                    <option value="bar">Carta Bar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Precio en Soles (S/) *
                  </label>
                  <input
                    type="number"
                    step="0.10"
                    value={editingMenuItem.price}
                    onChange={(e) =>
                      setEditingMenuItem({
                        ...editingMenuItem,
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-psy-yellow font-mono font-bold focus:outline-none focus:border-psy-yellow tabular-nums"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Sección / Etiqueta
                </label>
                <input
                  type="text"
                  value={editingMenuItem.tag || ''}
                  onChange={(e) =>
                    setEditingMenuItem({ ...editingMenuItem, tag: e.target.value })
                  }
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={2}
                  value={editingMenuItem.desc}
                  onChange={(e) =>
                    setEditingMenuItem({ ...editingMenuItem, desc: e.target.value })
                  }
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow resize-none"
                />
              </div>

              {/* CASILLA DENTRO DE EDITAR: DECLARAR COMO AGOTADO Y DESMARCAR */}
              <div className="bg-black/50 p-3.5 rounded-xl border border-gray-700">
                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!editingMenuItem.available}
                    onChange={(e) =>
                      setEditingMenuItem({
                        ...editingMenuItem,
                        available: !e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-red-500 rounded"
                  />
                  <span className="text-xs font-bold text-gray-200">
                    {!editingMenuItem.available
                      ? 'Declarado como Agotado (desmarcar para volver a poner Disponible)'
                      : 'Marcar casilla para declarar como Agotado'}
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingMenuItem(null)}
                  className="px-4 py-2.5 rounded-xl bg-gray-800 text-gray-300 text-xs font-semibold hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-psy-yellow hover:bg-yellow-400 text-gray-950 text-xs font-extrabold shadow-lg transition active:scale-95"
                >
                  Actualizar Platillo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: AÑADIR NUEVO MARCO A LA GALERÍA                 */}
      {/* ======================================================== */}
      {isAddGalleryModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#1f1422] border-2 border-purple-500/80 rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Palette className="w-5 h-5 text-psy-yellow" />
                <span>Añadir Nuevo Marco a la Galería</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddGalleryModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGalleryFrame} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Título / Identificación del Marco *
                </label>
                <input
                  type="text"
                  value={newFrameTitle}
                  onChange={(e) => setNewFrameTitle(e.target.value)}
                  placeholder="Ej. Marco #8 - Pared Terraza"
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Área / Ubicación en Sala *
                  </label>
                  <input
                    type="text"
                    value={newFrameArea}
                    onChange={(e) => setNewFrameArea(e.target.value)}
                    placeholder="Ej. Salón Principal"
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Formato / Tamaño *
                  </label>
                  <input
                    type="text"
                    value={newFrameSize}
                    onChange={(e) => setNewFrameSize(e.target.value)}
                    placeholder="Ej. Mediano (50x70 cm)"
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Precio Base Sugerido de Venta (S/)
                </label>
                <input
                  type="number"
                  step="5"
                  value={newFramePrice}
                  onChange={(e) => setNewFramePrice(e.target.value)}
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-psy-yellow font-mono font-bold focus:outline-none focus:border-psy-yellow tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Descripción del Espacio e Iluminación
                </label>
                <textarea
                  rows={2}
                  value={newFrameDesc}
                  onChange={(e) => setNewFrameDesc(e.target.value)}
                  placeholder="Orientación para artistas que deseen postular su cuadro..."
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow resize-none"
                />
              </div>

              <div className="bg-black/50 p-3 rounded-xl border border-gray-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newFrameOcupado}
                    onChange={(e) => setNewFrameOcupado(e.target.checked)}
                    className="w-4 h-4 accent-purple-500 rounded"
                  />
                  <span className="text-xs font-semibold text-gray-200">
                    Marcar marco como Ocupado actualmente
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddGalleryModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-gray-800 text-gray-300 text-xs font-semibold hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-frog-purple hover:bg-purple-600 text-white text-xs font-extrabold shadow-lg transition active:scale-95"
                >
                  Guardar en la Galería
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: MODIFICAR MARCO DE GALERÍA EXISTENTE             */}
      {/* ======================================================== */}
      {editingGalleryFrame && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#1f1422] border-2 border-frog-purple rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-psy-yellow" />
                <span>Modificar Espacio de Galería</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingGalleryFrame(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditGalleryModal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Título del Marco *
                </label>
                <input
                  type="text"
                  value={editingGalleryFrame.title}
                  onChange={(e) =>
                    setEditingGalleryFrame({
                      ...editingGalleryFrame,
                      title: e.target.value,
                    })
                  }
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Área / Pared
                  </label>
                  <input
                    type="text"
                    value={editingGalleryFrame.wallArea}
                    onChange={(e) =>
                      setEditingGalleryFrame({
                        ...editingGalleryFrame,
                        wallArea: e.target.value,
                      })
                    }
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Tamaño / Formato
                  </label>
                  <input
                    type="text"
                    value={editingGalleryFrame.size}
                    onChange={(e) =>
                      setEditingGalleryFrame({
                        ...editingGalleryFrame,
                        size: e.target.value,
                      })
                    }
                    className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Precio Base de Venta Sugerido (S/)
                </label>
                <input
                  type="number"
                  step="5"
                  value={editingGalleryFrame.defaultPrice || 150}
                  onChange={(e) =>
                    setEditingGalleryFrame({
                      ...editingGalleryFrame,
                      defaultPrice: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-psy-yellow font-mono font-bold focus:outline-none focus:border-psy-yellow tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={2}
                  value={editingGalleryFrame.desc}
                  onChange={(e) =>
                    setEditingGalleryFrame({
                      ...editingGalleryFrame,
                      desc: e.target.value,
                    })
                  }
                  className="w-full bg-black/60 border border-gray-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-psy-yellow resize-none"
                />
              </div>

              <div className="bg-black/50 p-3.5 rounded-xl border border-gray-700">
                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingGalleryFrame.status === 'ocupado'}
                    onChange={(e) =>
                      setEditingGalleryFrame({
                        ...editingGalleryFrame,
                        status: e.target.checked ? 'ocupado' : 'disponible',
                      })
                    }
                    className="w-4 h-4 accent-purple-500 rounded"
                  />
                  <span className="text-xs font-bold text-gray-200">
                    {editingGalleryFrame.status === 'ocupado'
                      ? 'Declarado como Ocupado (desmarcar para poner Disponible)'
                      : 'Marcar para declarar como Ocupado'}
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingGalleryFrame(null)}
                  className="px-4 py-2.5 rounded-xl bg-gray-800 text-gray-300 text-xs font-semibold hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-frog-purple hover:bg-purple-600 text-white text-xs font-extrabold shadow-lg transition active:scale-95"
                >
                  Actualizar Espacio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
