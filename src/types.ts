export type RouteId = 'inicio' | 'carta' | 'galeria' | 'arco' | 'admin';

export type MenuCategory = 'food' | 'bar';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  desc: string;
  price: number;
  available: boolean;
  image?: string;
  tag?: string;
}

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface CalculatedCartItem {
  product: MenuItem;
  quantity: number;
  subtotal: number;
}

export interface RecordedOrder {
  id: string;
  serial: string;
  date: string;
  detail: string;
  total: number;
  paid: boolean;
  table?: string;
  notes?: string;
}

export type FrameStatus = 'disponible' | 'ocupado' | 'reservado';

export interface GalleryFrame {
  id: number;
  title: string;
  size: string;
  desc: string;
  image?: string;
  wallArea: string;
  defaultPrice?: number;
  status?: FrameStatus;
}

export type ArcoRightType = 'Acceso' | 'Rectificación' | 'Cancelación' | 'Oposición';
export type ArcoRequestStatus = 'Recibida' | 'En revisión' | 'Atendida';

export interface ArcoRequest {
  id: string;
  rightType: ArcoRightType;
  fullName: string;
  documentId: string;
  contact: string;
  details: string;
  createdAt: string;
  status: ArcoRequestStatus;
}
