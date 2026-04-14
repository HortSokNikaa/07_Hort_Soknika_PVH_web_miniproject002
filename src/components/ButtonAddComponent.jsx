'use client'

import { Button } from "@heroui/react";
import React from "react";
import toast from "react-hot-toast";
import { useCartStore } from "@/store/useCartStore";

export default function ButtonAddComponent({ product}) {
 const {addToCart } = useCartStore();

  const handlePress = () =>{
   
      addToCart(product)

    
    toast.success( `${product.productName || "Product"} added to cart`,{
      position: "top-right",
      style:{
        borderRadius: '12px',
        background: '#111827',
        color: '#fff',
      },
      iconTheme:{
        primary: '#a3e635'
      }
    })
  };
  return (
    <Button
      isIconOnly
      onPress={handlePress}
      aria-label="Add to cart"
      className={`size-11 rounded-full bg-lime-400 text-xl font-light text-gray-900 shadow-sm transition hover:bg-lime-300 active:scale-95`}
    >
      +
    </Button>
  );



}