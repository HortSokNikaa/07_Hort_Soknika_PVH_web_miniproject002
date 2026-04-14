import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cart: [],
  
  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find(item => item.productId === product.productId);
    if (existingItem) {
      return {
        cart: state.cart.map(item =>
          item.productId === product.productId 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      };
    }
    return { cart: [...state.cart, { ...product, quantity: 1, imageUrl: product.imageUrl }] };
  }),
  updateQuantity: (productId, amount) => set((state) => ({
    cart: state.cart.map(item =>
        item.productId === productId
        ?{...item, quantity: Math.max(1, item.quantity + amount)}
        : item
    )
  })),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.productId !== productId)
  })),

  clearCart: () => set({ cart: [] }),
}));