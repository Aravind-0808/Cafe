import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { X, Trash2, Plus, Minus, Coffee, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    cartSubtotal 
  } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="cart-drawer-backdrop" onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <ShoppingBag className="logo-gold" size={20} />
            <span>Shopping Cart ({cartItems.length})</span>
          </div>
          <button className="cart-close-btn" onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Drawer Items List */}
        <div className="cart-drawer-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <Coffee size={48} className="empty-cart-icon" />
              <p className="empty-text">Your cart is completely empty</p>
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/menu');
                }}
              >
                Browse Our Menu
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item, idx) => {
                const itemId = item.isCustom ? item.name : item.id;
                const isCustom = !!item.isCustom;
                const customDetails = item.details || null;

                return (
                  <div key={`${item.id}-${idx}-${isCustom}`} className="cart-item-card">
                    {/* Item Image */}
                    <div className="cart-item-img-wrapper">
                      <img 
                        src={item.image || '/assets/coffee_brewing.png'} 
                        alt={item.name} 
                        className="cart-item-img" 
                      />
                    </div>

                    {/* Item Details */}
                    <div className="cart-item-info">
                      <h4 className="cart-item-name">{item.name}</h4>
                      {isCustom && customDetails && (
                        <div className="cart-item-recipe-details">
                          <span>Base: {customDetails.base}</span>
                          <span>Milk: {customDetails.milk}</span>
                          <span>Syrup: {customDetails.syrup}</span>
                        </div>
                      )}
                      <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                      
                      {/* Quantity Controls */}
                      <div className="cart-item-controls-row">
                        <div className="cart-quantity-selector">
                          <button 
                            className="qty-btn" 
                            onClick={() => updateQuantity(itemId, item.quantity - 1, isCustom, customDetails)}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="qty-val">{item.quantity}</span>
                          <button 
                            className="qty-btn" 
                            onClick={() => updateQuantity(itemId, item.quantity + 1, isCustom, customDetails)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button 
                          className="cart-item-delete" 
                          onClick={() => removeFromCart(itemId, isCustom, customDetails)}
                          aria-label="Remove Item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-row">
              <span className="summary-label">Subtotal</span>
              <span className="summary-val">${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row fee-row">
              <span className="summary-label">Estimated Delivery / Fees</span>
              <span className="summary-val text-muted">Calculated at checkout</span>
            </div>
            
            <button className="btn btn-primary checkout-trigger-btn" onClick={handleCheckoutClick}>
              <span>Proceed to Checkout</span>
              <ShoppingBag size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
