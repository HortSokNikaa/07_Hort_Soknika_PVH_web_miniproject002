'use client';
import { useState, useMemo } from 'react';

export const useProductManager = (initialProducts = []) => {
  const [products, setProducts] = useState(initialProducts);
  const [sortOrder, setSortOrder] = useState('name_asc');

  const sortedProducts = useMemo(() => {
    let result = Array.isArray(products) ? [...products] : [];
    if (sortOrder === 'name_asc') {
      result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    } else if (sortOrder === 'name_desc') {
      result.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
    }
    return result;
  }, [products, sortOrder]);

  const addProduct = (newProduct) => {
    setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
  };

  return { sortedProducts, setSortOrder, addProduct, sortOrder };
};