'use client';
import React, { useMemo } from 'react';
import { useComparison } from '@/contexts/ComparisonContext';
import { arGlassesData } from '@/data/products';
import { Product } from '@/types';
import NavigationSimple from '@/components/NavigationSimple';

export default function ComparePage() {
  const { comparison } = useComparison();

  const comparisonProducts = useMemo(() => {
    if (!comparison || !Array.isArray(comparison.items)) return [];
    return comparison.items
      .map((item) => arGlassesData.find((product) => product.id === item.id))
      .filter((product): product is Product => product !== undefined)
      .sort((a, b) => {
        const aItem = comparison.items.find((item) => item.id === a.id);
        const bItem = comparison.items.find((item) => item.id === b.id);
        return (aItem?.position || 0) - (bItem?.position || 0);
      });
  }, [comparison]);

  if (!comparison || !Array.isArray(comparison.items)) {
    return (
      <div className="app-container">
        <NavigationSimple />
        <main className="comparison-main" id="main-content">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold">Please wait...</h1>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <NavigationSimple />
      {/* Konten perbandingan untuk: {comparisonProducts.length} produk */}
    </div>
  );
}