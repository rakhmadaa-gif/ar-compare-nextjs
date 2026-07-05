'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, ArrowUpDown } from 'lucide-react';
import { ProductData } from '@/lib/market-utils';

// --- Komponen Terkecil ---
const ProductDetailCard: React.FC<{ product: ProductData }> = ({ product }) => (
  <div className="text-sm">
    <p><strong>Category:</strong> {product.category}</p>
    <p><strong>Price:</strong> ${product.price}</p>
    {/* Tambahkan detail lainnya sesuai kebutuhan */}
  </div>
);

// --- Wrapper ---
const ProductDetailCardWrapper: React.FC<{
  product: ProductData;
  onRemove: (id: string) => void;
}> = ({ product, onRemove }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center justify-between">
        {product.name}
        <Button variant="ghost" size="sm" onClick={() => onRemove(product.productId)}>
          <X className="h-4 w-4" />
        </Button>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <ProductDetailCard product={product} />
    </CardContent>
  </Card>
);

// --- Battle Logic ---
const HeadToHeadBattle: React.FC<{ product1: ProductData; product2: ProductData }> = ({ product1, product2 }) => (
  <div className="grid grid-cols-2 gap-4 text-center">
    <div>{product1.scores.overall}</div>
    <div>{product2.scores.overall}</div>
  </div>
);

// --- Komponen Utama ---
const EnhancedProductComparison: React.FC<{
  products: ProductData[];
  onRemoveProduct: (productId: string) => void;
}> = ({ products, onRemoveProduct }) => {
  if (products.length !== 2) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <ArrowUpDown className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Head-to-Head Comparison</h3>
          <p className="text-gray-600">Select exactly 2 products for head-to-head comparison.</p>
        </CardContent>
      </Card>
    );
  }

  const [product1, product2] = products;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-center">
            {product1.name} vs {product2.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <HeadToHeadBattle product1={product1} product2={product2} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProductDetailCardWrapper product={product1} onRemove={onRemoveProduct} />
        <ProductDetailCardWrapper product={product2} onRemove={onRemoveProduct} />
      </div>
    </div>
  );
};

export default EnhancedProductComparison;