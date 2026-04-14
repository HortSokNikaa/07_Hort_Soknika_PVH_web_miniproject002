"use client";
import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";
import { Button } from "@heroui/react";

 
export default function CartPage(){
    const {cart, removeFromCart , updateQuantity, clearCart} = useCartStore();
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if(cart.length === 0){
       return (
      <div className="flex flex-col items-center justify-center py-40">
        <p className="text-xl text-gray-500">Your cart is empty.</p>
        <Button className="mt-4 bg-lime-400" href="/shop">Go Shopping</Button>
      </div>
    );
    }
  return (
    <div className="mx-auto max-w-4xl p-6 min-h-screen">
      <h1 className="text-3xl font-bold mb-2">Your cart</h1>
      <p className="text-gray-500 mb-8 text-sm italic">
        Cart is stored in memory for this visit — refreshing the page clears it.
      </p>

      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.productId} className="flex items-center justify-between border border-gray-100 p-5 rounded-2xl bg-white shadow-sm hover:shadow-md transition">
            <div className="flex gap-5 items-center">
             <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                <Image 
                  src={item.imageUrl || "/placeholder.png"} 
                  alt={item.name} 
                  fill 
                  className="object-cover"
                  unoptimized 
                />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                <p className="text-gray-400 text-sm">${item.price.toFixed(2)} each</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-4 bg-gray-50 rounded-full px-4 py-1.5 border border-gray-200">
                <button 
                  onClick={() => updateQuantity(item.productId, -1)}
                  className="hover:text-lime-600 font-bold text-lg transition px-1"
                >−</button>
                <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.productId, 1)}
                  className="hover:text-lime-600 font-bold text-lg transition px-1"
                >+</button>
              </div>
              
              <p className="font-bold text-xl text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
              
              <button 
                onClick={() => removeFromCart(item.productId)} 
                className="text-red-500 text-xs font-bold hover:text-red-700 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

   
      <div className="mt-10 border-t border-gray-200 pt-8">
        <div className="flex justify-between items-center mb-8">
          <span className="text-2xl font-bold text-gray-800">Subtotal</span>
          <span className="text-3xl font-black text-gray-900">${subtotal.toFixed(2)}</span>
        </div>    
        <div className="flex flex-col gap-4">
          <Button className="w-full py-8 bg-gray-900 text-white font-bold text-xl rounded-2xl shadow-lg hover:bg-gray-800 transition">
            Checkout
          </Button>
          <button 
            onClick={clearCart}
            className="w-full text-gray-500 hover:text-gray-600 text-sm font-medium transition"
          >
            Clear cart
          </button>
        </div>
      </div>
    </div>
  );
}
