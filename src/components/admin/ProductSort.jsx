'use client';
import React from "react";

export default function ProductSort({ onSortChange }) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-gray-600">Sort</label>
      <select 
        onChange={(e) => onSortChange(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 bg-white text-sm outline-none focus:ring-2 focus:ring-lime-500"
      >
        <option value="name_asc">Name (A-Z)</option>
        <option value="name_desc">Name (Z-A)</option>
      </select>
    </div>
  );
}