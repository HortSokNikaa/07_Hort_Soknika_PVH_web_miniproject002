'use client'; 

import React from 'react';
import { useProductManager } from '@/hooks/useProductManager';
import CreateProductModal from '@/components/admin/CreateProductModal';
import ProductSort from '@/components/admin/ProductSort';
import ShopCardComponent from '@/components/shop/ShopCardComponent';

export default function ManageProductsPage() {
  const { sortedProducts, setSortOrder, addProduct } = useProductManager([]);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold">Manage Products</h1>
          <p className="text-gray-500">Create, update, and delete products (Local State)</p>
        </div>
        
        <div className="flex items-center gap-4">
          <ProductSort onSortChange={setSortOrder} />
          <CreateProductModal onSave={addProduct} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedProducts.map((product) => (
          <ShopCardComponent key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}