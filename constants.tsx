
import { Product, Table, TableStatus } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 's1',
    name: 'Beras Premium Pandan Wangi 5kg',
    price: 85000,
    category: 'Beras',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800',
    description: 'Beras putih kualitas premium, pulen dan harum alami.',
    stock: 50,
    unit: 'Karung'
  },
  {
    id: 's2',
    name: 'Minyak Goreng Kelapa 2L',
    price: 38500,
    category: 'Minyak & Gula',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800',
    description: 'Minyak goreng jernih, tahan panas dan rendah kolesterol.',
    stock: 120,
    unit: 'Botol'
  },
  {
    id: 's3',
    name: 'Telur Ayam Negeri 1kg',
    price: 28000,
    category: 'Telur & Susu',
    image: 'https://images.unsplash.com/photo-1582722872445-44c59ebc41dd?auto=format&fit=crop&q=80&w=800',
    description: 'Telur ayam segar pilihan dari peternakan lokal.',
    stock: 30,
    unit: 'kg'
  },
  {
    id: 's4',
    name: 'Gula Pasir Kristal 1kg',
    price: 17500,
    category: 'Minyak & Gula',
    image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&q=80&w=800',
    description: 'Gula pasir tebu murni tanpa pemutih.',
    stock: 200,
    unit: 'Bungkus'
  },
  {
    id: 's5',
    name: 'Garam Laut Organik',
    price: 12000,
    category: 'Bumbu Dapur',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    description: 'Garam laut alami tinggi mineral.',
    stock: 80,
    unit: 'Bungkus'
  },
  {
    id: 's6',
    name: 'Susu UHT Full Cream 1L',
    price: 21000,
    category: 'Telur & Susu',
    image: 'https://images.unsplash.com/photo-1550583724-125581cc2586?auto=format&fit=crop&q=80&w=800',
    description: 'Susu sapi segar diproses dengan teknologi UHT.',
    stock: 45,
    unit: 'Kotak'
  },
  {
    id: 's7',
    name: 'Mie Instan Goreng (DUS)',
    price: 115000,
    category: 'Instan',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800',
    description: '1 Kardus isi 40 bungkus mie goreng favorit.',
    stock: 15,
    unit: 'Dus'
  },
  {
    id: 's8',
    name: 'Tepung Terigu Serbaguna 1kg',
    price: 14500,
    category: 'Beras',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    description: 'Tepung terigu protein sedang untuk berbagai olahan.',
    stock: 100,
    unit: 'Bungkus'
  }
];

export const TABLES: Table[] = [
  { id: 'R1', name: 'Rak Depan', status: TableStatus.AVAILABLE, capacity: 0 },
  { id: 'R2', name: 'Rak Tengah', status: TableStatus.AVAILABLE, capacity: 0 },
  { id: 'R3', name: 'Gudang Belakang', status: TableStatus.AVAILABLE, capacity: 0 },
];
