
export enum TableStatus {
  AVAILABLE = 'available',
  OCCUPIED = 'occupied',
  RESERVED = 'reserved',
  CLEANING = 'cleaning'
}

export type Role = 'admin' | 'cashier';

export type Category = 'Beras' | 'Minyak & Gula' | 'Telur & Susu' | 'Bumbu Dapur' | 'Instan';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  stock: number;
  unit: string;
}

export interface OrderItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  tableId: string | null;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  timestamp: number;
  total: number;
  paymentMethod?: string;
}

export interface Table {
  id: string;
  name: string;
  status: TableStatus;
  capacity: number;
  currentOrderId?: string;
}

export type ViewType = 'inventory' | 'pos' | 'packing' | 'reports';
