import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, CreditCard, CheckCircle, ShieldCheck, Printer } from 'lucide-react';

export default function Checkout() {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const navigate = useNavigate();

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  // Shipping Method
  const [shipping, setShipping] = useState(5.00); // Default $5 Standard

  // Card UI Focus
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // checkout Flow States
  const [checkoutStep, setCheckoutStep] = useState('form'); // form -> processing -> success
  const [loadingText, setLoadingText] = useState('');
  const [receiptCode, setReceiptCode] = useState('');

  const tax = cartSubtotal * 0.08; // 8% Tax
  const total = cartSubtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    // Format card number: xxxx xxxx xxxx xxxx
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      value = parts.join(' ');
    }
    setFormData((prev) => ({ ...prev, cardNumber: value.substring(0, 19) }));
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setFormData((prev) => ({ ...prev, cardExpiry: value.substring(0, 5) }));
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    setFormData((prev) => ({ ...prev, cardCvv: value.substring(0, 3) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    // Trigger loading sequence
    setCheckoutStep('processing');
    
    // Simulate luxury transaction steps
    const loadLabels = [
      'Establishing secure bank gateways...',
      'Validating premium account lines...',
      'Authorizing credit channels...',
      'Generating transactional receipts...'
    ];

    let currentLabelIdx = 0;
    setLoadingText(loadLabels[0]);

    const interval = setInterval(() => {
      currentLabelIdx++;
      if (currentLabelIdx < loadLabels.length) {
        setLoadingText(loadLabels[currentLabelIdx]);
      } else {
        clearInterval(interval);
        // Generate random receipt code
        const code = `AROMA-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`;
        setReceiptCode(code);
        setCheckoutStep('success');
      }
    }, 1200);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleReturnHome = () => {
    clearCart();
    navigate('/');
  };

  if (checkoutStep === 'processing') {
    return (
      <div className="checkout-processing-container">
        <div className="processing-inner-card glass-panel">
          <div className="spinning-bean-loader">
            <svg className="processing-bean" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50,15 C25,15 15,35 15,50 C15,68 30,85 50,85 C75,85 85,65 85,50 C85,32 70,15 50,15 Z M48,80 C32,78 22,65 22,50 C22,41 27,29 35,23 C31,29 28,38 29,48 C30,58 37,68 47,73 C49,75 51,76 53,77 C51,78 50,79 48,80 Z M65,77 C69,71 72,62 71,52 C70,42 63,32 53,27 C51,25 49,24 47,23 C49,22 50,21 52,20 C68,22 78,35 78,50 C78,59 73,71 65,77 Z" />
            </svg>
          </div>
          <h3 className="processing-title">Processing Payment</h3>
          <p className="processing-status-label">{loadingText}</p>
        </div>
      </div>
    );
  }

  if (checkoutStep === 'success') {
    return (
      <div className="checkout-success-view">
        <div className="container success-container">
          <div className="success-badge-card">
            <CheckCircle className="success-icon" size={60} />
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for choosing Aroma & Co. Your fresh batch is now being calibrated.</p>
          </div>

          {/* Printable Thermal Receipt Card */}
          <div className="printable-receipt-card glass-panel" id="invoice-receipt">
            <div className="receipt-header">
              <h3 className="receipt-brand">AROMA & CO.</h3>
              <p className="receipt-slogan">Crafted Roast & Culinary Space</p>
              <p className="receipt-meta">TEL: +1 (555) 234-OATS • COFFEE LABS</p>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-details-row">
              <span>Receipt Code:</span>
              <span className="receipt-bold">{receiptCode}</span>
            </div>
            <div className="receipt-details-row">
              <span>Date Issued:</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="receipt-details-row">
              <span>Guest Name:</span>
              <span>{formData.name}</span>
            </div>
            <div className="receipt-details-row">
              <span>Delivery Address:</span>
              <span>{formData.address}, {formData.city}</span>
            </div>

            <div className="receipt-divider"></div>

            {/* Receipt Items List */}
            <div className="receipt-items-grid">
              {cartItems.map((item, idx) => (
                <div key={idx} className="receipt-item-line">
                  <div className="receipt-item-name-qty">
                    <span>{item.name} (x{item.quantity})</span>
                    {item.isCustom && item.details && (
                      <span className="receipt-sub-recipe">Bespoke: {item.details.base} + {item.details.milk}</span>
                    )}
                  </div>
                  <span className="receipt-item-line-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="receipt-divider"></div>

            {/* Financial totals */}
            <div className="receipt-summary-grid">
              <div className="receipt-summary-line">
                <span>Subtotal:</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="receipt-summary-line">
                <span>Shipping ({shipping === 5 ? 'Standard' : 'Priority'}):</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="receipt-summary-line">
                <span>Sales Tax (8%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="receipt-summary-line receipt-total-line">
                <span>NET TOTAL:</span>
                <span className="receipt-bold">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="receipt-divider"></div>

            {/* Printable Mock Barcode */}
            <div className="receipt-barcode-wrapper">
              <div className="barcode-bars">
                {Array.from({ length: 28 }).map((_, bIdx) => {
                  const width = bIdx % 3 === 0 ? '4px' : bIdx % 2 === 0 ? '1px' : '2px';
                  const spacing = bIdx % 4 === 0 ? '3px' : '1px';
                  return (
                    <div 
                      key={bIdx} 
                      style={{ 
                        width: width, 
                        height: '40px', 
                        backgroundColor: 'var(--text-primary)', 
                        marginRight: spacing 
                      }}
                    ></div>
                  );
                })}
              </div>
              <span className="barcode-numeric">{receiptCode.replace(/\D/g, '')}</span>
            </div>

            <div className="receipt-footer">
              <p>Keep this invoice for farm-to-cup tracking details.</p>
              <p>Certified Organic by Aroma Standards.</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="success-action-ctas">
            <button className="btn btn-secondary print-action-btn" onClick={handlePrintReceipt}>
              <Printer size={18} />
              <span>Print Receipt</span>
            </button>
            <button className="btn btn-primary" onClick={handleReturnHome}>
              <span>Return to Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page-section">
      <div className="container checkout-container">
        {/* Back Link & Page Title Header */}
        <div className="checkout-header">
          <button className="checkout-back-link" onClick={() => navigate('/menu')}>
            <ArrowLeft size={16} />
            <span>Back to Menu Catalog</span>
          </button>

          <h2 className="section-title">Payment & Dispatch</h2>
        </div>

        {cartItems.length === 0 ? (
          <div className="checkout-empty-state glass-panel">
            <ShoppingBag size={48} className="empty-cart-icon" />
            <p>Your shopping cart is currently empty. Please select a roastery parcel before checkout.</p>
            <button className="btn btn-primary" onClick={() => navigate('/menu')}>
              Go to Menu Catalog
            </button>
          </div>
        ) : (
          <form className="checkout-layout-grid" onSubmit={handleSubmit}>
            {/* Left Column: Forms */}
            <div className="checkout-form-column">
              <div className="checkout-form-card glass-panel">
                <h3>1. Dispatch Address</h3>
                
                <div className="checkout-input-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      placeholder="Jane Doe" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>
                </div>

                <div className="checkout-input-row-2">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      placeholder="jane@example.com" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      placeholder="+1 (555) 000-0000" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>
                </div>

                <div className="checkout-input-row">
                  <div className="form-group">
                    <label>Shipping Street Address</label>
                    <input 
                      type="text" 
                      name="address" 
                      required 
                      placeholder="123 Roastery Lane" 
                      value={formData.address} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>
                </div>

                <div className="checkout-input-row-2">
                  <div className="form-group">
                    <label>City</label>
                    <input 
                      type="text" 
                      name="city" 
                      required 
                      placeholder="Seattle" 
                      value={formData.city} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <label>Zip Code</label>
                    <input 
                      type="text" 
                      name="zip" 
                      required 
                      placeholder="98101" 
                      value={formData.zip} 
                      onChange={handleInputChange} 
                      className="form-input" 
                    />
                  </div>
                </div>

                {/* Shipping Selection */}
                <div className="form-group shipping-selector-group">
                  <label>Shipping Mode</label>
                  <div className="shipping-options-row">
                    <div 
                      className={`shipping-box ${shipping === 5.00 ? 'selected' : ''}`}
                      onClick={() => setShipping(5.00)}
                    >
                      <span className="ship-type">Standard Roast Mail</span>
                      <span className="ship-time">3-5 Business Days</span>
                      <span className="ship-price">$5.00</span>
                    </div>
                    <div 
                      className={`shipping-box ${shipping === 10.00 ? 'selected' : ''}`}
                      onClick={() => setShipping(10.00)}
                    >
                      <span className="ship-type">Priority Heat Express</span>
                      <span className="ship-time">Next Day Dispatch</span>
                      <span className="ship-price">$10.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Checkout Card Visuals & Order Summary */}
            <div className="checkout-summary-column">
              {/* Premium Interactive credit card face */}
              <div className="credit-card-gui-wrapper">
                <div className={`credit-card-gui-face ${isCardFlipped ? 'flipped' : ''}`}>
                  {/* Front Side */}
                  <div className="card-face-front glass-panel">
                    <div className="card-face-header">
                      <CreditCard size={28} className="card-chip-icon" />
                      <span className="card-brand-logo">AROMA CARD</span>
                    </div>
                    
                    <div className="card-face-number">
                      {formData.cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="card-face-footer">
                      <div className="card-footer-item">
                        <span className="card-footer-label">CARD HOLDER</span>
                        <span className="card-footer-val">{formData.cardName.toUpperCase() || 'JANE DOE'}</span>
                      </div>
                      <div className="card-footer-item">
                        <span className="card-footer-label">EXPIRES</span>
                        <span className="card-footer-val">{formData.cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="card-face-back glass-panel">
                    <div className="card-black-magnetic-strip"></div>
                    <div className="card-cvv-strip">
                      <div className="card-signature-box">Signature Authorized</div>
                      <div className="card-cvv-display">{formData.cardCvv || '•••'}</div>
                    </div>
                    <p className="card-compliance-text">Issued under roastery calibration guidelines. Card remains property of Aroma labs.</p>
                  </div>
                </div>
              </div>

              {/* Credit Card Input Form */}
              <div className="payment-inputs-card glass-panel">
                <h3>2. Payment Authentication</h3>

                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input 
                    type="text" 
                    name="cardName" 
                    required 
                    placeholder="Jane Doe" 
                    value={formData.cardName} 
                    onChange={handleInputChange}
                    onFocus={() => setIsCardFlipped(false)}
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label>Credit Card Number</label>
                  <input 
                    type="text" 
                    name="cardNumber" 
                    required 
                    placeholder="4000 1234 5678 9010" 
                    value={formData.cardNumber} 
                    onChange={handleNumberChange}
                    onFocus={() => setIsCardFlipped(false)}
                    className="form-input" 
                  />
                </div>

                <div className="checkout-input-row-2">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input 
                      type="text" 
                      name="cardExpiry" 
                      required 
                      placeholder="MM/YY" 
                      value={formData.cardExpiry} 
                      onChange={handleExpiryChange}
                      onFocus={() => setIsCardFlipped(false)}
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV Security Code</label>
                    <input 
                      type="password" 
                      name="cardCvv" 
                      required 
                      placeholder="***" 
                      value={formData.cardCvv} 
                      onChange={handleCvvChange}
                      onFocus={() => setIsCardFlipped(true)}
                      onBlur={() => setIsCardFlipped(false)}
                      className="form-input" 
                    />
                  </div>
                </div>

                {/* Checkout Summary Calculations */}
                <div className="checkout-summary-math-grid">
                  <div className="math-row">
                    <span>Subtotal Items</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="math-row">
                    <span>Dispatch Mode</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  <div className="math-row">
                    <span>Sales Tax (8.0%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="math-row math-total-row">
                    <span>NET CHARGE</span>
                    <span className="total-highlight">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary payment-submit-btn">
                  <ShieldCheck size={18} />
                  <span>Authorize Charge (${total.toFixed(2)})</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
