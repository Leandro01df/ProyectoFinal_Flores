import React, { createContext, useContext, useState } from "react";

export const CartContext = createContext();

// Hook para usar el carrito
export function useCart() {
  return useContext(CartContext);
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addItem = (product, qty) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);

      if (exists) {
        return prev.map(p =>
          p.id === product.id
            ? { ...p, qty: Math.min((p.qty || 0) + qty, p.stock ?? Infinity) }
            : p
        );
      }

      return [...prev, { ...product, qty }];
    });
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, p) => sum + (p.qty || 0), 0);
  const subtotal = cart.reduce((sum, p) => sum + (p.qty || 0) * (p.price || 0), 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, clearCart, totalItems, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
};