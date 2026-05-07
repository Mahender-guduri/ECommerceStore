import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('luxury_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('luxury_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty = 1, size, color) => {
    setCartItems(prev => {
      // Check if item with same id, size, and color already exists
      const existingItemIndex = prev.findIndex(
        item => item.id === product.id && item.size === size && item.color === color
      );

      if (existingItemIndex >= 0) {
        const newCart = [...prev];
        newCart[existingItemIndex].qty += qty;
        return newCart;
      }
      return [...prev, { ...product, qty, size, color, cartItemId: `${product.id}-${size}-${color}` }];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQty = (cartItemId, qty) => {
    if (qty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => item.cartItemId === cartItemId ? { ...item, qty } : item)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  // Example discount logic: 10% off if subtotal > 500
  const discount = subtotal > 500 ? subtotal * 0.1 : 0;
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 15;
  const grandTotal = subtotal - discount + shipping;

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      totalItems,
      subtotal,
      discount,
      shipping,
      grandTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};
