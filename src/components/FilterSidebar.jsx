import React from "react";

export function FilterSidebar({ priceRange, setPriceRange, resetFilters, selectedCategories, setSelectedCategories }) {
  const toggleCategory = (id) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sticky top-4 space-y-8">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-xl text-gray-900">Filters</h3>
          <button 
            onClick={resetFilters} 
            className="text-xs text-gray-500 border px-3 py-1 rounded-full hover:bg-gray-50 transition"
          >
            Reset filters
          </button>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
            Price Range
          </h4>
          <div className="flex justify-between text-sm font-semibold mb-2">
            <span>$0 — ${priceRange[1]}</span>
          </div>
          <input
            type="range"
            min="0"
            max="300"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black"
          />
          <div className="flex justify-between text-[10px] text-gray-400 mt-2">
            <span>$0</span>
            <span>$300</span>
          </div>
        </div>
        <div>
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
            Quick Select
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {[50, 100, 150].map((price) => (
              <button
                key={price}
                onClick={() => setPriceRange([0, price])}
                className="rounded-xl border border-gray-100 py-2.5 text-xs font-medium hover:bg-black hover:text-white transition-all"
              >
                Under ${price}
              </button>
            ))}
            <button
              onClick={() => setPriceRange([0, 300])}
              className="rounded-xl border border-gray-100 py-2.5 text-xs font-medium hover:bg-black hover:text-white transition-all"
            >
              All prices
            </button>
          </div>
        </div>
        <div>
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
            Categories
          </h4>
          <label className="flex items-center justify-between cursor-pointer group">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                checked={selectedCategories.includes("bb4602f4-b347-4dcd-9851-10bc4add37f3")}
                onChange={() => toggleCategory("bb4602f4-b347-4dcd-9851-10bc4add37f3")}
                className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" 
              />
              <span className="text-sm font-medium text-gray-700">Skincare</span>
            </div>
            <span className="bg-gray-50 text-gray-400 text-[10px] px-2 py-0.5 rounded-full">3</span>
          </label>
        </div>
      </div>
    </aside>
  );
}
