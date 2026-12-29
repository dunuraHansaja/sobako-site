import React from 'react';

export default function WishlistPage({
  wishlistItems,
  onRemoveItem,
  onAddToCart,
  onBuyNow,
  onMoveAllToCart,
  onContinueShopping,
}) {
  return (
    <div className="wishlist-page">
      <div className="wl-container">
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

        <header className="wl-header">
          <div>
            <h1 className="cart-title">
              Your Saved <span className="cart-green">Wishlist</span>
            </h1>
            <p className="cart-subtitle">
              {wishlistItems.length === 0
                ? 'Save your favourite Sri Lankan rice, porridges, and herbal blends here.'
                : `${wishlistItems.length} ${wishlistItems.length === 1 ? 'product' : 'products'} saved for later.`}
            </p>
          </div>

          {wishlistItems.length > 0 && (
            <button
              type="button"
              className="wl-move-all-btn"
              onClick={() => onMoveAllToCart && onMoveAllToCart()}
            >
              <span>Move All to Cart</span>
              <span aria-hidden="true">→</span>
            </button>
          )}
        </header>

        {wishlistItems.length === 0 ? (
          <div className="cart-empty-card">
            <div className="cart-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path
                  d="M12 20.5C12 20.5 3.5 14.8 3.5 8.6C3.5 5.8 5.7 3.6 8.4 3.6C10.1 3.6 11.4 4.5 12 5.7C12.6 4.5 13.9 3.6 15.6 3.6C18.3 3.6 20.5 5.8 20.5 8.6C20.5 14.8 12 20.5 12 20.5Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2>Your wishlist is empty</h2>
            <p>
              Tap the heart icon on any Sobako product to build your personal Sri Lankan
              pantry list.
            </p>
            <button
              type="button"
              className="cart-primary-btn"
              onClick={() => onContinueShopping && onContinueShopping()}
            >
              Explore Products →
            </button>
          </div>
        ) : (
          <div className="wl-grid">
            {wishlistItems.map((item, idx) => {
              const installment = (item.price / 3).toFixed(2);
              return (
                <article
                  key={item.id}
                  className="wl-card"
                  style={{ '--wl-i': idx }}
                >
                  <div className="wl-card-top">
                    <span className="cart-item-badge">{item.category}</span>
                    <button
                      type="button"
                      className="wl-heart-remove"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.title} from wishlist`}
                      title="Remove from wishlist"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                  </div>

                  <div className="wl-thumb-wrap">
                    <img src={item.image} alt={item.title} className="wl-thumb-img" loading="lazy" />
                  </div>

                  <div className="wl-card-body">
                    <h2 className="wl-card-title">{item.title}</h2>
                    <p className="wl-card-sub">{item.subtitle}</p>
                    <span className="wl-card-meta">{item.meta}</span>

                    <div className="wl-price-row">
                      <strong className="wl-price">LKR {item.price.toFixed(2)}</strong>
                      <span className="wl-installment">
                        3 X Rs. {installment} with <strong>mintpay</strong>
                      </span>
                    </div>

                    <div className="wl-card-actions">
                      <button
                        type="button"
                        className="wl-add-btn"
                        onClick={() => onAddToCart && onAddToCart(item, 1, true)}
                      >
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        className="wl-buy-btn"
                        onClick={() => onBuyNow && onBuyNow(item, 1)}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
