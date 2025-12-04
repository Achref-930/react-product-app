// Import React hooks for context and state management
import React, { createContext, useState, useContext, useEffect } from 'react';

/**
 * CartContext - Global state management for shopping cart
 * Provides cart items, add/remove functions, and persistence
 */
const CartContext = createContext();

/**
 * Custom hook to use cart context
 * @returns {Object} Cart state and functions
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

/**
 * CartProvider Component
 * Wraps the application to provide cart functionality
 * @param {Object} children - Child components
 */
export const CartProvider = ({ children }) => {
  // Initialize cart from localStorage or empty array
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('techStoreCart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('techStoreCart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartItems]);

  /**
   * Add item to cart or increase quantity if already exists
   * @param {Object} product - Product to add
   * @param {string} selectedColor - Selected color variant
   * @param {string} selectedSize - Selected size variant
   */
  const addToCart = (product, selectedColor = null, selectedSize = null) => {
    setCartItems(prevItems => {
      // Check if item with same product ID and variants already exists
      const existingItemIndex = prevItems.findIndex(
        item => 
          item.id === product.id && 
          item.selectedColor === selectedColor && 
          item.selectedSize === selectedSize
      );

      if (existingItemIndex > -1) {
        // Item exists, increase quantity
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += 1;
        return updatedItems;
      } else {
        // New item, add to cart
        return [...prevItems, {
          ...product,
          selectedColor,
          selectedSize,
          quantity: 1,
          cartId: `${product.id}-${selectedColor}-${selectedSize}-${Date.now()}` // Unique ID for cart item
        }];
      }
    });
  };

  /**
   * Remove item from cart
   * @param {string} cartId - Unique cart item ID
   */
  const removeFromCart = (cartId) => {
    setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId));
  };

  /**
   * Update item quantity in cart
   * @param {string} cartId - Unique cart item ID
   * @param {number} quantity - New quantity
   */
  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    );
  };

  /**
   * Clear all items from cart
   */
  const clearCart = () => {
    setCartItems([]);
  };

  /**
   * Get total number of items in cart
   * @returns {number} Total item count
   */
  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  /**
   * Get total price of all items in cart
   * @returns {number} Total price
   */
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      // Remove $ and convert to number
      const price = parseFloat(item.price.replace('$', ''));
      return total + (price * item.quantity);
    }, 0);
  };

  // Context value object
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    getCartTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
