"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const ProductDetail = ({ product }) => {
  const [mainImage, setMainImage] = useState(product?.imageUrl || "/placeholder.png");
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || 'gray');
  const [selectedSize, setSelectedSize] = useState('m');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  useEffect(() => {
    if (product?.imageUrl) setMainImage(product.imageUrl);
  }, [product]);

  if (!product) return <p className="text-center p-10 font-sans">Product not found.</p>;


  const colorMap = {
    blue: "#3b82f6", 
    gray: "#9ca3af", 
    black: "#1a202c",
    white: "#ffffff",
    pink: "#ec4899"
  };

  const renderStars = (rating = 0) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}>★</span>
    ));
  };

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  return (
    <div className="flex flex-col md:flex-row gap-12 p-8 max-w-7xl mx-auto font-sans bg-white">
    
      <div className="flex-1 space-y-6">
        <div className="bg-white border border-gray-100 rounded-3xl p-10 flex items-center justify-center min-h-[500px] shadow-sm">
          <Image 
            src={mainImage} 
            alt={product.productName || product.name} 
            width={500} 
            height={500} 
            className="w-full h-auto object-contain mix-blend-multiply transition-opacity duration-300"
          />
        </div>
        <div className="flex gap-4">
          {[product.imageUrl, "/thumb-alt-1.png", "/thumb-alt-2.png"].map((img, i) => (
            <button 
              key={i} 
              onClick={() => setMainImage(img)}
              className={`w-20 h-20 border-2 rounded-xl p-2 transition-all bg-white flex items-center justify-center ${
                mainImage === img ? 'border-blue-500 shadow-sm' : 'border-gray-100'
              }`}
            >
               <Image src={product.imageUrl} alt="thumb" width={60} height={60} className="object-contain" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-6">
      

        <div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight">
            {product.productName || product.name}
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="text-xl">{renderStars(product.rating || 0)}</div>
            <span className="text-gray-400 text-sm">({product.rating || "0.0"})</span>
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-blue-700">${product.price?.toFixed(2)}</span>
          <span className="text-gray-300 line-through text-lg">$3.42</span>
        </div>

        <div>
          <p className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-tighter">Choose a color</p>
          <div className="flex gap-3">
            {(product.colors || ['blue', 'gray']).map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`group flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all ${
                  selectedColor === color 
                    ? 'border-gray-800 bg-gray-50' 
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <span 
                  className="w-4 h-4 rounded-full border border-gray-200"
                  style={{ backgroundColor: colorMap[color.toLowerCase()] || color }}
                />
                <span className={`text-sm font-medium capitalize ${selectedColor === color ? 'text-gray-900' : 'text-gray-400'}`}>
                  {color}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-tighter">Choose a size</p>
          <div className="flex gap-4">
            {['m', 'l'].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full border-2 transition-all ${
                  selectedSize === size 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-gray-100 text-gray-400'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${selectedSize === size ? 'bg-blue-600' : 'bg-gray-200'}`} />
                <span className="font-bold uppercase text-sm">{size}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed max-w-md">
          {product.description || "Description not provided for this item."}
        </p>

        {isAdded && (
          <div className="bg-green-50 text-green-700 px-4 py-3 rounded-2xl border border-green-100 text-sm flex justify-between items-center animate-bounce">
            <span>Added to cart — <span className="underline font-bold cursor-pointer">view cart</span></span>
          </div>
        )}

        <div className="flex items-center gap-4 pt-4">
          <div className="flex items-center border-2 border-gray-100 rounded-2xl h-14 bg-gray-50">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-5 text-xl">−</button>
            <span className="w-10 text-center font-bold">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="px-5 text-xl">+</button>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-[#1a202c] text-white h-14 rounded-2xl font-bold hover:bg-black transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
          >
            🛍️ Add to cart
          </button>
        </div>

        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
          <span className="text-xl">🔄</span>
          <div className="text-[10px] text-gray-500">
            <p className="font-bold text-gray-700 uppercase">Free 30-day returns</p>
            <p>See return policy details in cart.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;