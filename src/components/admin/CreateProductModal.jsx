'use client'; 
import React, { useState } from 'react';
export default function CreateProductModal({ onSave }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ name, price: Number(price) });
    setIsOpen(false);
    setName('');
    setPrice('');
  };

  if (!isOpen) return (
    <button 
      onClick={() => setIsOpen(true)}
      className="bg-[#86ef47] px-4 py-2 rounded-full font-bold text-sm"
    >
      + Create product
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
        <h2 className="text-xl font-bold mb-4">Create product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            className="w-full border p-2 rounded" 
            placeholder="Product Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input 
            className="w-full border p-2 rounded" 
            placeholder="Price" 
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border rounded-full">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#86ef47] rounded-full font-bold">Create</button>
          </div>
        </form>
      </div>
    </div>
  );
}