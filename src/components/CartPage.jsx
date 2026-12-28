import React, { useState } from 'react';

const FREE_SHIPPING_THRESHOLD = 3500;

export default function CartPage({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onContinueShopping,
}) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const discount = appliedPromo ? Math.round(subtotal * appliedPromo.rate) : 0;
  const deliveryFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 350;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);
  const installment = (grandTotal / 3).toFixed(2);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === 'SOBAKO10' || cleaned === 'WELCOME10') {
      setAppliedPromo({ code: cleaned, rate: 0.1 });
      setPromoError('');
    } else {
      setPromoError('Try code SOBAKO10 for 10% off your order.');
    }
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <button
          type="button"
          className="pd-back-link"
          onClick={() => onContinueShopping && onContinueShopping()}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M12.5 5L7.5 10l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Continue Shopping</span>
        </button>

        <header className="cart-header">
          <div>
            <h1 className="cart-title">
              Your Shopping <span className="cart-green">Cart</span>
            </h1>
            <p className="cart-subtitle">
              {totalCount === 0
                ? 'Your cart is currently empty.'
                : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} ready for islandwide delivery.`}
            </p>
          </div>
        </header>

        {/* Free Delivery Progress Banner */}
        {cartItems.length > 0 && (
          <div className="cart-shipping-bar">
            <div className="cart-shipping-copy">
              {remainingForFree === 0 ? (
                <span>
                  <strong>Congratulations!</strong> You&apos;ve unlocked{' '}
                  <strong className="cart-green">Free Islandwide Delivery</strong>.
                </span>
              ) : (
                <span>
                  Add <strong>LKR {remainingForFree.toFixed(2)}</strong> more to unlock{' '}
                  <strong className="cart-green">Free Islandwide Delivery</strong>.
                </span>
              )}
              <span className="cart-shipping-pct">{Math.round(shippingProgress)}%</span>
            </div>
            <div className="cart-progress-track">
              <div
                className="cart-progress-fill"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="cart-empty-card">
            <div className="cart-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 4h2.5l2.2 10.2h10.6l2-7.2H6.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
                <circle cx="17.2" cy="18.5" r="1.4" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h2>Your Sobako cart is empty</h2>
            <p>
              Explore our authentic Sri Lankan heirloom rice, traditional porridges, herbal
              kenda, and stone-milled flours.
            </p>
            <button
              type="button"
              className="cart-primary-btn"
              onClick={() => onContinueShopping && onContinueShopping()}
            >
              Browse Products →
            </button>
          </div>
        ) : (
          <div className="cart-grid">
            {/* Left Column: Cart Line Items */}
            <div className="cart-items-col">
              {cartItems.map((item, idx) => {
                const lineTotal = item.price * item.qty;
                const lineInstallment = (lineTotal / 3).toFixed(2);
                return (
                  <article
                    key={item.id}
                    className="cart-item-card"
                    style={{ '--ci': idx }}
                  >
                    <div className="cart-item-thumb">
                      <img src={item.image} alt={item.title} />
                    </div>

                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <div>
                          {item.category && (
                            <span className="cart-item-badge">{item.category}</span>
                          )}
                          <h2 className="cart-item-title">{item.title}</h2>
                          <p className="cart-item-meta">
                            {item.subtitle ? `${item.subtitle} · ` : ''}
                            {item.meta || '200g | 10 servings'}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          title="Remove item"
                        >
                          ×
                        </button>
                      </div>

                      <div className="cart-item-bottom">
                        <div className="pd-qty-stepper pd-buy-stepper" aria-label="Quantity">
                          <button
                            type="button"
                            className="pd-qty-btn"
                            onClick={() => onUpdateQty(item.id, item.qty - 1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="pd-qty-value">{item.qty}</span>
                          <button
                            type="button"
                            className="pd-qty-btn"
                            onClick={() => onUpdateQty(item.id, item.qty + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <div className="cart-item-pricing">
                          <span className="cart-item-price">
                            LKR {lineTotal.toFixed(2)}
                          </span>
                          <span className="cart-item-installment">
                            3 X Rs. {lineInstallment} with <strong>mintpay</strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="cart-summary-col" aria-label="Order Summary">
              <div className="cart-summary-card">
                <h2 className="cart-summary-title">Order Summary</h2>

                {/* Promo Code Form */}
                <form className="cart-promo-form" onSubmit={handleApplyPromo}>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (e.g. SOBAKO10)"
                    className="cart-promo-input"
                    aria-label="Promo code"
                  />
                  <button type="submit" className="cart-promo-btn">
                    Apply
                  </button>
                </form>
                {promoError && <p className="cart-promo-msg is-error">{promoError}</p>}
                {appliedPromo && (
                  <p className="cart-promo-msg is-success">
                    Code <strong>{appliedPromo.code}</strong> applied (10% off)
                  </p>
                )}

                <div className="cart-summary-rows">
                  <div className="cart-summary-row">
                    <span>Subtotal ({totalCount} items)</span>
                    <span>LKR {subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="cart-summary-row is-discount">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>− LKR {discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="cart-summary-row">
                    <span>Islandwide Delivery</span>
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

                <button
                  type="button"
                  className="cart-checkout-btn"
                  onClick={() =>
                    onProceedToCheckout && onProceedToCheckout({ discount, appliedPromo })
                  }
                >
                  <span>Proceed to Checkout</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="cart-trust-strip">
                  <span>✓ Islandwide Delivery</span>
                  <span>✓ 7-Day Returns</span>
                  <span>✓ Secure Payment</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
