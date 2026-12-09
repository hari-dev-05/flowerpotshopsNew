import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2800 ? null : prev));
    }, 3000);
  };

  const fetchCart = useCallback(async () => {
    if (!user) {
      setItems([]);
      setTotalAmount(0);
      setTotalItems(0);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      setItems(data.items || []);
      setTotalAmount(data.totalAmount || 0);
      setTotalItems(data.totalItems || 0);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await api.post('/cart/add', { productId, quantity });
    setItems(data.items || []);
    setTotalAmount(data.totalAmount || 0);
    setTotalItems(data.totalItems || 0);
    showToast(data.message || 'Added to cart!');
    return data;
  };

  const updateQuantity = async (productId, quantity) => {
    const { data } = await api.put(`/cart/update/${productId}`, { quantity });
    setItems(data.items || []);
    setTotalAmount(data.totalAmount || 0);
    setTotalItems(data.totalItems || 0);
  };

  const removeItem = async (productId) => {
    const { data } = await api.delete(`/cart/remove/${productId}`);
    setItems(data.items || []);
    setTotalAmount(data.totalAmount || 0);
    setTotalItems(data.totalItems || 0);
    showToast('Removed from cart', 'info');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalAmount,
        totalItems,
        loading,
        toast,
        fetchCart,
        addToCart,
        updateQuantity,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
