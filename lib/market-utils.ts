// lib/market-utils.ts
import { Product } from '@/types/products'; // Sesuaikan path jika perlu
import { marketAnalysis } from '@/data/market-analysis';

export interface ProductData {
  productId: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  scores: {
    displayQuality: number;
    valueForMoney: number;
    buildQuality: number;
    innovation: number;
    userExperience: number;
    overall: number;
  };
}

// Fungsi yang sudah ada (Pertahankan)
export const getProductById = (productId: string) => /* ... isi fungsi lama Anda ... */;
export const getProductsByCategory = (category: string) => /* ... isi fungsi lama Anda ... */;

// Fungsi pembantu baru (Untuk visualizer)
export const formatProductName = (id: string) => id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export const extractBrand = (id: string) => {
  const brand = id.split('-')[0];
  const map: Record<string, string> = { 'xreal': 'Xreal', 'viture': 'Viture', 'rokid': 'Rokid', 'rayneo': 'RayNeo' };
  return map[brand] || brand.charAt(0).toUpperCase() + brand.slice(1);
};

export const determineCategory = (id: string) => {
  const map: Record<string, string> = { 'xreal-one-pro': 'Premium', 'viture-pro-xr': 'Premium' };
  return map[id] || 'Unknown';
};

export const getProductPrice = (id: string) => {
  const map: Record<string, number> = { 'xreal-one-pro': 599, 'viture-pro-xr': 449 };
  return map[id] || 0;
};