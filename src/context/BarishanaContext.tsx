import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  CalculatedCartItem,
  CartEntry,
  GalleryFrame,
  MenuItem,
  RecordedOrder,
  RouteId,
} from '../types';
import { DEFAULT_GALLERY_FRAMES, DEFAULT_MENU, VENUE_INFO } from '../data/defaultData';

interface BarishanaContextType {
  // Navigation
  activeRoute: RouteId;
  navigateTo: (route: RouteId) => void;

  // Live Menu Catalog
  menuData: MenuItem[];
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  addMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  resetDefaultMenu: () => void;

  // Live Gallery Catalog (Control Maestro de Galería)
  galleryFrames: GalleryFrame[];
  addGalleryFrame: (frame: GalleryFrame) => void;
  updateGalleryFrame: (id: number, updates: Partial<GalleryFrame>) => void;
  deleteGalleryFrame: (id: number) => void;
  resetDefaultGallery: () => void;

  // Shopping Cart & Congruence
  cart: CartEntry[];
  addToCart: (productId: string) => void;
  changeCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCalculated: CalculatedCartItem[];
  cartTotal: number;
  cartCount: number;

  // Cart Modal
  isCartModalOpen: boolean;
  setIsCartModalOpen: (open: boolean) => void;

  // Orders & Accounting
  orders: RecordedOrder[];
  orderSequence: number;
  createOrderAndGetWhatsAppUrl: (table?: string, notes?: string) => { serial: string; url: string; message: string };
  toggleOrderPaid: (orderId: string) => void;
  deleteOrder: (orderId: string) => void;
  totalPaidRevenue: number;

  // Toast Notification
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const BarishanaContext = createContext<BarishanaContextType | undefined>(undefined);

const MENU_STORAGE_KEY = 'barishana_menu_v3';
const GALLERY_STORAGE_KEY = 'barishana_gallery_v1';
const ORDERS_STORAGE_KEY = 'barishana_orders_v2';
const SEQ_STORAGE_KEY = 'barishana_seq_v2';

function parseInitialRoute(): RouteId {
  const path = window.location.pathname.replace(/^\//, '').toLowerCase();
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  const target = hash || path;

  if (target === 'carta') return 'carta';
  if (target === 'galeria' || target === 'mural') return 'galeria';
  if (target === 'arco') return 'arco';
  if (target === 'admin' || target === 'maestro' || target === 'control') return 'admin';
  return 'inicio';
}

export const BarishanaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRoute, setActiveRoute] = useState<RouteId>(parseInitialRoute);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 1. Menu Catalog State (Curated)
  const [menuData, setMenuData] = useState<MenuItem[]>(() => {
    try {
      const stored = localStorage.getItem(MENU_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_MENU;
  });

  // 2. Gallery Frames State (Control Maestro de Galería)
  const [galleryFrames, setGalleryFrames] = useState<GalleryFrame[]>(() => {
    try {
      const stored = localStorage.getItem(GALLERY_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_GALLERY_FRAMES;
  });

  // 3. Cart State (Stores IDs only so any edit in Control Maestro is 100% congruent)
  const [cart, setCart] = useState<CartEntry[]>([]);

  // 4. Orders & Accounting
  const [orders, setOrders] = useState<RecordedOrder[]>(() => {
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return [
      {
        id: 'ord-init-1',
        serial: 'pedido nuevo _ 001 _ 28 _ 12 _ 2026',
        date: '28/12/2026 19:15',
        detail: '1x Desayuno Regional Barishana, 1x Café Americano de Especialidad',
        total: 22.9,
        paid: true,
        table: 'Mesa 2',
      },
      {
        id: 'ord-init-2',
        serial: 'pedido nuevo _ 002 _ 28 _ 12 _ 2026',
        date: '28/12/2026 20:30',
        detail: '2x Minipizza Selvática con Cecina, 1x Camu-Camu Sour de la Casa',
        total: 49.2,
        paid: false,
        table: 'Mesa 4',
      },
    ];
  });

  const [orderSequence, setOrderSequence] = useState<number>(() => {
    try {
      const stored = localStorage.getItem(SEQ_STORAGE_KEY);
      if (stored) {
        const val = parseInt(stored, 10);
        if (!isNaN(val) && val > 0) return val;
      }
    } catch {
      // fallback
    }
    return 3;
  });

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuData));
    } catch {
      // ignore
    }
  }, [menuData]);

  useEffect(() => {
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(galleryFrames));
    } catch {
      // ignore
    }
  }, [galleryFrames]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(SEQ_STORAGE_KEY, orderSequence.toString());
    } catch {
      // ignore
    }
  }, [orderSequence]);

  // Route Synchronization
  const navigateTo = (route: RouteId) => {
    setActiveRoute(route);
    const routePath = route === 'inicio' ? '/' : `/${route}`;
    if (window.location.pathname !== routePath) {
      window.history.pushState(null, '', routePath);
    }
    if (window.location.hash !== `#${route}`) {
      window.location.hash = route;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(parseInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  // Live Cart Calculation - Strictly congruent with Control Maestro
  const cartCalculated: CalculatedCartItem[] = useMemo(() => {
    return cart
      .map((entry) => {
        const product = menuData.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          product,
          quantity: entry.quantity,
          subtotal: Number(product.price) * entry.quantity,
        };
      })
      .filter((item): item is CalculatedCartItem => item !== null);
  }, [cart, menuData]);

  const cartTotal = useMemo(() => {
    return cartCalculated.reduce((acc, item) => acc + item.subtotal, 0);
  }, [cartCalculated]);

  const cartCount = useMemo(() => {
    return cart.reduce((acc, entry) => acc + entry.quantity, 0);
  }, [cart]);

  const addToCart = (productId: string) => {
    const product = menuData.find((p) => p.id === productId);
    if (!product || !product.available) {
      showToast('Este producto está declarado como Agotado');
      return;
    }
    setCart((prev) => {
      const idx = prev.findIndex((e) => e.productId === productId);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { productId, quantity: 1 }];
    });
    showToast(`+1 ${product.name} agregado al pedido`);
  };

  const changeCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) => {
          if (entry.productId === productId) {
            return { ...entry, quantity: entry.quantity + delta };
          }
          return entry;
        })
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((e) => e.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Menu Updates (Control Maestro - Carta)
  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setMenuData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
    showToast('Producto actualizado en tiempo real');
  };

  const addMenuItem = (item: MenuItem) => {
    setMenuData((prev) => [item, ...prev]);
    showToast(`Nuevo producto "${item.name}" añadido a la carta`);
  };

  const deleteMenuItem = (id: string) => {
    const item = menuData.find((m) => m.id === id);
    setMenuData((prev) => prev.filter((m) => m.id !== id));
    setCart((prev) => prev.filter((c) => c.productId !== id));
    showToast(item ? `"${item.name}" eliminado de la carta` : 'Platillo eliminado');
  };

  const resetDefaultMenu = () => {
    setMenuData(DEFAULT_MENU);
    showToast('Carta restaurada con la selección esencial');
  };

  // Gallery Updates (Control Maestro - Galería)
  const addGalleryFrame = (frame: GalleryFrame) => {
    setGalleryFrames((prev) => [...prev, frame]);
    showToast(`Nuevo marco "${frame.title}" añadido a la galería`);
  };

  const updateGalleryFrame = (id: number, updates: Partial<GalleryFrame>) => {
    setGalleryFrames((prev) =>
      prev.map((frame) => (frame.id === id ? { ...frame, ...updates } : frame))
    );
    showToast('Espacio de galería actualizado');
  };

  const deleteGalleryFrame = (id: number) => {
    const frame = galleryFrames.find((f) => f.id === id);
    setGalleryFrames((prev) => prev.filter((f) => f.id !== id));
    showToast(frame ? `Marco "${frame.title}" eliminado de la galería` : 'Espacio eliminado');
  };

  const resetDefaultGallery = () => {
    setGalleryFrames(DEFAULT_GALLERY_FRAMES);
    showToast('Espacios de galería restaurados');
  };

  // Order Submission & WhatsApp generation
  const createOrderAndGetWhatsAppUrl = (table?: string, notes?: string) => {
    const now = new Date();
    const seq = String(orderSequence).padStart(3, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();

    // Exact required serial format:
    // pedido nuevo _ [serie] _ [día] _ [mes] _ [año]
    const serial = `pedido nuevo _ ${seq} _ ${day} _ ${month} _ ${year}`;

    // Itemized list strictly using current live names and prices
    const itemLines = cartCalculated
      .map(
        (entry) =>
          `• ${entry.quantity}x ${entry.product.name} - S/ ${entry.subtotal.toFixed(2)}`
      )
      .join('\n');

    const totalFormatted = `S/ ${cartTotal.toFixed(2)}`;

    const messageParts = [
      serial,
      '',
      '¡Hola Barishana! Deseo realizar el siguiente pedido:',
      itemLines,
    ];

    if (table) {
      messageParts.push(`Ubicación: ${table}`);
    }
    if (notes) {
      messageParts.push(`Indicación: ${notes}`);
    }

    messageParts.push(`Total: ${totalFormatted}`);

    const fullMessage = messageParts.join('\n');
    const waUrl = `https://wa.me/${VENUE_INFO.whatsappDigits}?text=${encodeURIComponent(fullMessage)}`;

    // Record into accounting orders
    const newOrder: RecordedOrder = {
      id: `ord-${Date.now()}`,
      serial,
      date: `${day}/${month}/${year} ${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`,
      detail: cartCalculated
        .map((e) => `${e.quantity}x ${e.product.name}`)
        .join(', '),
      total: cartTotal,
      paid: false,
      table: table || 'Mesa General',
      notes,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setOrderSequence((prev) => prev + 1);
    clearCart();

    return { serial, url: waUrl, message: fullMessage };
  };

  const toggleOrderPaid = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const nextPaid = !ord.paid;
          showToast(
            nextPaid
              ? `Pedido ${ord.serial} marcado como PAGADO`
              : `Pedido ${ord.serial} marcado como PENDIENTE`
          );
          return { ...ord, paid: nextPaid };
        }
        return ord;
      })
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((ord) => ord.id !== orderId));
    showToast('Pedido eliminado de contabilidad');
  };

  const totalPaidRevenue = useMemo(() => {
    return orders.filter((o) => o.paid).reduce((sum, o) => sum + o.total, 0);
  }, [orders]);

  return (
    <BarishanaContext.Provider
      value={{
        activeRoute,
        navigateTo,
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
        cart,
        addToCart,
        changeCartQty,
        removeFromCart,
        clearCart,
        cartCalculated,
        cartTotal,
        cartCount,
        isCartModalOpen,
        setIsCartModalOpen,
        orders,
        orderSequence,
        createOrderAndGetWhatsAppUrl,
        toggleOrderPaid,
        deleteOrder,
        totalPaidRevenue,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </BarishanaContext.Provider>
  );
};

export const useBarishana = () => {
  const context = useContext(BarishanaContext);
  if (!context) {
    throw new Error('useBarishana must be used within a BarishanaProvider');
  }
  return context;
};
