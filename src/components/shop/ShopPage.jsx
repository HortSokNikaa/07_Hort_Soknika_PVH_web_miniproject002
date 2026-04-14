"use client";
import React, { useState, useMemo, useEffect } from "react"; 
import ShopCardComponent from "@/components/shop/ShopCardComponent";
import { FilterSidebar } from "@/components/FilterSidebar";


export default function ShopPage({ initialProducts = [] }) {
  const [products, setProducts] = useState(initialProducts);
  const [isLoading, setIsLoading] = useState(initialProducts.length === 0);
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
 

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const price = parseFloat(product.price);
      const matchesPrice = !isNaN(price) && price >= 0 && price <= priceRange[1];
      const matchesSearch = product.name?.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.categoryId);
      return matchesPrice && matchesSearch && matchesCategory;
    });
  }, [products, priceRange, search, selectedCategories]);

  const handleReset = () => {
    setSearch("");
    setPriceRange([0, 300]);
    setSelectedCategories([]);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-gray-500">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="mx-auto max-w-[1400px] px-6 py-10">
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Luxury beauty products</h1>
          <p className="text-gray-500 mt-2">Use the filters to narrow by price and brand.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <FilterSidebar
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            resetFilters={handleReset}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
          
          <main className="flex-1 w-full">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
              <p className="text-sm text-gray-500 font-medium">
                Showing <span className="text-black font-bold">{filteredProducts.length}</span> products
              </p>
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Search by product name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-2xl border-none bg-white p-4 shadow-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-black outline-none transition"
                />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900">No products found</h3>
                <p className="text-gray-400 mt-2">Try adjusting filters or search.</p>
                <button
                  onClick={handleReset}
                  className="mt-6 bg-black text-white px-6 py-2 rounded-full font-bold"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 min-h-[200px]">
                {filteredProducts.map((product, idx) => (
                  <ShopCardComponent key={product.id || product.productId || idx} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}