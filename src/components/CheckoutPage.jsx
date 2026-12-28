import React, { useState } from 'react';

const DISTRICTS = [
  'Colombo',
  'Gampaha',
  'Kalutara',
  'Kandy',
  'Galle',
  'Matara',
  'Kurunegala',
  'Negombo',
  'Anuradhapura',
  'Jaffna',
  'Badulla',
  'Ratnapura',
];

export default function CheckoutPage({
  items,
  onBackToCart,
  onContinueShopping,
  onOrderComplete,
}) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    district: 'Colombo',
    notes: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderConfirmed, setOrderConfirmed] = useState(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const deliveryFee =
    deliveryMethod === 'express' ? 550 : subtotal >= 3500 ? 0 : 350;
  const grandTotal = subtotal + deliveryFee;
  const installment = (grandTotal / 3).toFixed(2);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) return;
    const orderId = `SBK-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmed({
      orderId,
      customer: form.fullName,
      district: form.district,
      paymentMethod,
      deliveryMethod,
      total: grandTotal,
      itemCount: totalCount,
    });
    if (onOrderComplete) onOrderComplete();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (orderConfirmed) {
    return (
      <div className="checkout-page">
        <div className="chk-container">
          <div className="chk-success-card" role="status">
            <div className="chk-success-icon" aria-hidden="true">✓</div>
            <span className="chk-success-kicker">ORDER CONFIRMED</span>
            <h1 className="chk-success-title">
              Thank you, {orderConfirmed.customer}!
            </h1>
            <p className="chk-success-desc">
              Your Sobako order <strong>#{orderConfirmed.orderId}</strong> has been placed
              and is being carefully packed at our Sri Lankan facility.
            </p>

            <div className="chk-success-meta">
              <div>
                <span>Order Number</span>
                <strong>#{orderConfirmed.orderId}</strong>
              </div>
              <div>
                <span>Items</span>
                <strong>{orderConfirmed.itemCount} packs</strong>
              </div>
              <div>
                <span>Destination</span>
                <strong>{orderConfirmed.district}, Sri Lanka</strong>
              </div>
              <div>
                <span>Total Paid</span>
                <strong className="cart-green">
                  LKR {orderConfirmed.total.toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="cart-primary-btn"
              onClick={() => onContinueShopping && onContinueShopping()}
            >
              Continue Shopping →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="chk-container">
        <button
          type="button"
          className="pd-back-link"
          onClick={() => onBackToCart && onBackToCart()}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M12.5 5L7.5 10l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Back to Cart</span>
        </button>

        {/* Checkout Progress Stepper */}
        <header className="chk-header">
          <h1 className="cart-title">
            Secure <span className="cart-green">Checkout</span>
          </h1>
          <div className="chk-steps" aria-label="Checkout steps">
            <span className="chk-step is-done">
              <span>1</span> Cart
            </span>
            <span className="chk-step-line" aria-hidden="true" />
            <span className="chk-step is-active">
              <span>2</span> Delivery &amp; Payment
            </span>
            <span className="chk-step-line" aria-hidden="true" />
            <span className="chk-step">
              <span>3</span> Confirmation
            </span>
          </div>
        </header>

        <form className="chk-grid" onSubmit={handlePlaceOrder}>
          {/* Left Column: Shipping + Delivery + Payment */}
          <div className="chk-form-col">
            {/* 1. Shipping Details */}
            <section className="chk-card">
              <h2 className="chk-card-title">1. Contact &amp; Shipping Details</h2>
              <div className="chk-fields-grid">
                <div className="chk-field is-full">
                  <label htmlFor="chk-name">Full Name *</label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    placeholder="e.g. Kasun Perera"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                  />
                </div>

                <div className="chk-field">
                  <label htmlFor="chk-email">Email Address *</label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>

                <div className="chk-field">
                  <label htmlFor="chk-phone">Mobile Number *</label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    placeholder="+94 77 123 4567"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  />
                </div>

                <div className="chk-field is-full">
                  <label htmlFor="chk-address">Street Address *</label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    placeholder="House No, Street Name, Apartment"
                    value={form.address}
                    onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                  />
                </div>

                <div className="chk-field">
                  <label htmlFor="chk-city">City / Town *</label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    placeholder="e.g. Nugegoda"
                    value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                  />
                </div>

                <div className="chk-field">
                  <label htmlFor="chk-district">District</label>
                  <select
                    id="chk-district"
                    value={form.district}
                    onChange={(e) => setForm((p) => ({ ...p, district: e.target.value }))}
                  >
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* 2. Delivery Method */}
            <section className="chk-card">
              <h2 className="chk-card-title">2. Delivery Method</h2>
              <div className="chk-option-grid">
                <label
                  className={`chk-option-card ${deliveryMethod === 'standard' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'standard'}
                    onChange={() => setDeliveryMethod('standard')}
                  />
                  <div>
                    <strong>Standard Islandwide Delivery</strong>
                    <span>2 – 4 working days across Sri Lanka</span>
                  </div>
                  <strong className="cart-green">
                    {subtotal >= 3500 ? 'FREE' : 'LKR 350'}
                  </strong>
                </label>

                <label
                  className={`chk-option-card ${deliveryMethod === 'express' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'express'}
                    onChange={() => setDeliveryMethod('express')}
                  />
                  <div>
                    <strong>Express Colombo Delivery</strong>
                    <span>Same-day or next-day priority courier</span>
                  </div>
                  <strong>LKR 550</strong>
                </label>
              </div>
            </section>

            {/* 3. Payment Method */}
            <section className="chk-card">
              <h2 className="chk-card-title">3. Payment Method</h2>
              <div className="chk-option-stack">
                <label
                  className={`chk-option-card ${paymentMethod === 'card' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />
                  <div>
                    <strong>Credit / Debit Card</strong>
                    <span>Visa, Mastercard &amp; LankaPay encrypted checkout</span>
                  </div>
                </label>

                {paymentMethod === 'card' && (
                  <div className="chk-card-inputs">
                    <input
                      type="text"
                      placeholder="Card Number (e.g. 4532 •••• •••• 8891)"
                      value={form.cardNumber}
                      onChange={(e) => setForm((p) => ({ ...p, cardNumber: e.target.value }))}
                    />
                    <div className="chk-card-split">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={form.cardExpiry}
                        onChange={(e) => setForm((p) => ({ ...p, cardExpiry: e.target.value }))}
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        value={form.cardCvc}
                        onChange={(e) => setForm((p) => ({ ...p, cardCvc: e.target.value }))}
                      />
                    </div>
                  </div>
                )}

                <label
                  className={`chk-option-card ${paymentMethod === 'mintpay' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'mintpay'}
                    onChange={() => setPaymentMethod('mintpay')}
                  />
                  <div>
                    <strong>
                      Mintpay <span className="cart-green">3 Interest-Free Installments</span>
                    </strong>
                    <span>3 X Rs. {installment} — zero hidden fees</span>
                  </div>
                </label>

                <label
                  className={`chk-option-card ${paymentMethod === 'cod' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <div>
                    <strong>Cash on Delivery (COD)</strong>
                    <span>Pay in cash when your Sobako parcel arrives</span>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="chk-summary-col" aria-label="Checkout Order Summary">
            <div className="cart-summary-card">
              <h2 className="cart-summary-title">Order Summary ({totalCount})</h2>

              <div className="chk-items-list">
                {items.map((item) => (
                  <div key={item.id} className="chk-summary-item">
                    <div className="chk-item-thumb">
                      <img src={item.image} alt={item.title} />
                      <span className="chk-item-qty">{item.qty}</span>
                    </div>
                    <div className="chk-item-info">
                      <strong>{item.title}</strong>
                      <span>{item.meta || '200g | 10 servings'}</span>
                    </div>
                    <span className="chk-item-price">
                      LKR {(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>LKR {subtotal.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? 'cart-green-bold' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `LKR ${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="cart-summary-total">
                <div>
                  <span className="cart-total-label">Total</span>
                  <span className="cart-total-sub">
                    3 X Rs. {installment} with <strong className="cart-green">mintpay</strong>
                  </span>
                </div>
                <strong className="cart-total-amount">
                  LKR {grandTotal.toFixed(2)}
                </strong>
              </div>

              <button type="submit" className="cart-checkout-btn">
                <span>Place Order — LKR {grandTotal.toFixed(2)}</span>
              </button>

              <div className="cart-trust-strip">
                <span>🔒 256-Bit SSL Encrypted</span>
                <span>✓ 100% Sri Lankan Origin</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
