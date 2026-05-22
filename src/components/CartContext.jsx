import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('aroma-cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart storage', e);
      }
    }
  }, []);

  // Sync cart to localStorage on change
  useEffect(() => {
    localStorage.setItem('aroma-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      // For custom simulator drinks, we always treat them as unique unless they match exactly
      if (item.isCustom) {
        // Look for an identical custom drink recipe
        const existingIdx = prevItems.findIndex(
          (i) => i.isCustom && 
                 i.name === item.name && 
                 i.details.base === item.details.base &&
                 i.details.milk === item.details.milk &&
                 i.details.syrup === item.details.syrup
        );
        if (existingIdx > -1) {
          const newItems = [...prevItems];
          newItems[existingIdx].quantity += 1;
          return newItems;
        } else {
          return [...prevItems, { ...item, quantity: 1 }];
        }
      }

      // For standard catalog items, check by ID
      const existingIdx = prevItems.findIndex((i) => i.id === item.id && !i.isCustom);
      if (existingIdx > -1) {
        const newItems = [...prevItems];
        newItems[existingIdx].quantity += 1;
        return newItems;
      }

      return [...prevItems, { ...item, quantity: 1 }];
    });
    
    // Automatically open Cart Drawer when adding an item for fluid UX
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId, isCustom = false, customDetails = null) => {
    setCartItems((prevItems) => {
      if (isCustom && customDetails) {
        return prevItems.filter(
          (i) => !(i.isCustom && 
                   i.name === itemId && 
                   i.details.base === customDetails.base &&
                   i.details.milk === customDetails.milk &&
                   i.details.syrup === customDetails.syrup)
        );
      }
      return prevItems.filter((i) => !(i.id === itemId && !i.isCustom));
    });
  };

  const updateQuantity = (itemId, quantity, isCustom = false, customDetails = null) => {
    if (quantity <= 0) {
      removeFromCart(itemId, isCustom, customDetails);
      return;
    }

    setCartItems((prevItems) => {
      return prevItems.map((item) => {
        if (isCustom && customDetails && item.isCustom) {
          if (item.name === itemId && 
              item.details.base === customDetails.base &&
              item.details.milk === customDetails.milk &&
              item.details.syrup === customDetails.syrup) {
            return { ...item, quantity };
          }
        } else if (!isCustom && !item.isCustom && item.id === itemId) {
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartSubtotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
