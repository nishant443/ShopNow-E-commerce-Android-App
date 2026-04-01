import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [cart, setCart]         = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders]     = useState([]);
  const [user]                  = useState({ name: 'Rahul Sharma', email: 'rahul@email.com', phone: '+91 98765 43210', avatar: 'RS' });

  // ── CART ──────────────────────────────────────────────
  const addToCart = (product, size, color, qty = 1) => {
    setCart(prev => {
      const key = `${product.id}-${size}-${color}`;
      const exists = prev.find(i => i.key === key);
      if (exists) return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { key, product, size, color, qty }];
    });
  };

  const removeFromCart = (key) => setCart(prev => prev.filter(i => i.key !== key));

  const updateQty = (key, qty) => {
    if (qty < 1) return removeFromCart(key);
    setCart(prev => prev.map(i => i.key === key ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const savings   = cart.reduce((sum, i) => sum + (i.product.mrp - i.product.price) * i.qty, 0);

  // ── WISHLIST ──────────────────────────────────────────
  const toggleWishlist = (product) => {
    setWishlist(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  };
  const isWishlisted = (id) => wishlist.some(p => p.id === id);

  // ── ORDERS ───────────────────────────────────────────
  const placeOrder = (address, payment) => {
    const order = {
      id: 'ORD' + Date.now(),
      items: [...cart],
      total: cartTotal + 40 - (cartTotal > 499 ? 40 : 0),
      address,
      payment,
      status: 'Confirmed',
      date: new Date().toLocaleDateString('en-IN'),
      deliveryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return order;
  };

  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, clearCart,
      cartTotal, cartCount, savings,
      wishlist, toggleWishlist, isWishlisted,
      orders, placeOrder, user,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
