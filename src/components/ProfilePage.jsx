import React, { useState } from 'react';

const SAMPLE_ORDERS = [
  {
    id: 'SBK-842190',
    date: 'Dec 18, 2026',
    status: 'Delivered',
    total: 1995,
    items: [
      {
        id: 'p-1',
        title: 'Rice Mix Porridge Sri Lanka',
        subtitle: 'Nutritious Rice Blend',
        category: 'Porridge',
        meta: '200g | 10 servings',
        price: 495,
        image: '/assets/pouch-cat-2.png',
        qty: 2,
      },
      {
        id: 'p-2',
        title: 'Heenbovitiya Herbal Porridge',
        subtitle: 'Traditional Herbal Blend',
        category: 'Herbal Porridge',
        meta: '200g | 10 servings',
        price: 540,
        image: '/assets/pouch-cat-3.png',
        qty: 1,
      },
    ],
  },
  {
    id: 'SBK-819402',
    date: 'Dec 04, 2026',
    status: 'In Transit',
    total: 1500,
    items: [
      {
        id: 'p-4',
        title: 'Suwandel Traditional Rice',
        subtitle: 'Aromatic Heirloom Rice',
        category: 'Traditional Rice',
        meta: '800g | 12 servings',
        price: 980,
        image: '/assets/pouch-cat-5.png',
        qty: 1,
      },
      {
        id: 'p-3',
        title: 'Red Rice Heritage Porridge',
        subtitle: 'Nutritious Red Rice Blend',
        category: 'Porridge',
        meta: '200g | 10 servings',
        price: 520,
        image: '/assets/pouch-cat-1.png',
        qty: 1,
      },
    ],
  },
  {
    id: 'SBK-790315',
    date: 'Nov 19, 2026',
    status: 'Delivered',
    total: 1120,
    items: [
      {
        id: 'p-5',
        title: 'Kalu Heenati Porridge Mix',
        subtitle: 'Antioxidant Whole Grain',
        category: 'Porridge',
        meta: '200g | 10 servings',
        price: 560,
        image: '/assets/pouch-cat-4.png',
        qty: 2,
      },
    ],
  },
];

const INITIAL_SAVED = [
  {
    id: 'p-1',
    title: 'Rice Mix Porridge Sri Lanka',
    subtitle: 'Nutritious Rice Blend',
    category: 'Porridge',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-2.png',
  },
  {
    id: 'p-2',
    title: 'Heenbovitiya Herbal Porridge',
    subtitle: 'Traditional Herbal Blend',
    category: 'Herbal Porridge',
    meta: '200g | 10 servings',
    price: 540,
    image: '/assets/pouch-cat-3.png',
  },
  {
    id: 'p-5',
    title: 'Kalu Heenati Porridge Mix',
    subtitle: 'Antioxidant Whole Grain',
    category: 'Porridge',
    meta: '200g | 10 servings',
    price: 560,
    image: '/assets/pouch-cat-4.png',
  },
];

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    recipient: 'Kasun Perera',
    street: 'No. 42/B, Nawala Road, Nugegoda',
    city: 'Colombo, Sri Lanka',
    phone: '+94 77 482 9104',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    recipient: 'Kasun Perera',
    street: 'Level 06, Park Street Mews, Colombo 02',
    city: 'Colombo, Sri Lanka',
    phone: '+94 77 482 9104',
    isDefault: false,
  },
];

const PROFILE_TABS = [
  { id: 'overview', label: 'Profile Overview' },
  { id: 'orders', label: 'My Orders' },
  { id: 'wishlist', label: 'Saved Wishlist' },
  { id: 'addresses', label: 'Delivery Addresses' },
  { id: 'settings', label: 'Account Settings' },
];

export default function ProfilePage({
  wishlistItems: sharedWishlist,
  onRemoveWishlistItem,
  onAddToCart,
  onOpenProducts,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState({
    fullName: 'Kasun Perera',
    email: 'kasun.perera@sobako.lk',
    phone: '+94 77 482 9104',
    city: 'Colombo, Sri Lanka',
    birthday: '1994-06-15',
  });
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [savedItems, setSavedItems] = useState(INITIAL_SAVED);
  const displayedWishlist = sharedWishlist || savedItems;
  const handleRemoveSaved = (id) => {
    if (onRemoveWishlistItem) {
      onRemoveWishlistItem(id);
    } else {
      setSavedItems((prev) => prev.filter((p) => p.id !== id));
    }
  };
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    street: '',
    city: '',
    phone: '',
  });
  const [prefs, setPrefs] = useState({
    orderSms: true,
    recipesNews: true,
    mintpayOffers: false,
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  const initials = profile.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2600);
  };

  const handleReorder = (order) => {
    if (!onAddToCart) return;
    order.items.forEach((item, idx) => {
      onAddToCart(item, item.qty, idx === order.items.length - 1);
    });
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.label.trim() || !newAddress.street.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        label: newAddress.label.trim(),
        recipient: profile.fullName,
        street: newAddress.street.trim(),
        city: newAddress.city.trim() || 'Colombo, Sri Lanka',
        phone: newAddress.phone.trim() || profile.phone,
        isDefault: false,
      },
    ]);
    setNewAddress({ label: '', street: '', city: '', phone: '' });
    setShowNewAddress(false);
  };

  const handleSetDefaultAddress = (id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  return (
    <div className="profile-page">
      <div className="prof-container">
        {/* Top Customer Identity Banner */}
        <header className="prof-hero-card">
          <div className="prof-identity">
            <div className="prof-avatar" aria-hidden="true">
              {initials || 'SP'}
            </div>
            <div>
              <span className="prof-member-pill">Sobako Family Member · Since 2024</span>
              <h1 className="prof-greeting">
                Welcome back, <span className="cart-green">{profile.fullName}</span>
              </h1>
              <p className="prof-email">{profile.email} · {profile.city}</p>
            </div>
          </div>

          <div className="prof-quick-stats">
            <div className="prof-stat-box">
              <strong>{SAMPLE_ORDERS.length}</strong>
              <span>Orders</span>
            </div>
            <div className="prof-stat-box">
              <strong>{displayedWishlist.length}</strong>
              <span>Saved</span>
            </div>
            <div className="prof-stat-box is-green">
              <strong>1,240</strong>
              <span>Points</span>
            </div>
          </div>
        </header>

        {/* 2-Column Account Workspace */}
        <div className="prof-grid">
          {/* Left Heritage Cream Sidebar */}
          <aside className="prof-sidebar" aria-label="Account sections">
            <nav className="prof-nav-list">
              {PROFILE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`prof-nav-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <span>{tab.label}</span>
                    {tab.id === 'orders' && (
                      <span className="prof-nav-count">{SAMPLE_ORDERS.length}</span>
                    )}
                    {tab.id === 'wishlist' && (
                      <span className="prof-nav-count">{displayedWishlist.length}</span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="prof-sidebar-footer">
              <button
                type="button"
                className="prof-shop-btn"
                onClick={() => onOpenProducts && onOpenProducts()}
              >
                Explore Products →
              </button>
            </div>
          </aside>

          {/* Right Content Panel */}
          <div className="prof-main">
            {/* TAB 1: PROFILE OVERVIEW */}
            {activeTab === 'overview' && (
              <section className="prof-panel" aria-label="Personal Information">
                <div className="prof-panel-head">
                  <div>
                    <h2 className="prof-panel-title">Personal Information</h2>
                    <p className="prof-panel-sub">
                      Keep your contact details updated for faster islandwide checkout.
                    </p>
                  </div>
                </div>

                <form className="prof-form" onSubmit={handleSaveProfile}>
                  <div className="chk-fields-grid">
                    <div className="chk-field">
                      <label htmlFor="prof-name">Full Name</label>
                      <input
                        id="prof-name"
                        type="text"
                        value={profile.fullName}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, fullName: e.target.value }))
                        }
                      />
                    </div>
                    <div className="chk-field">
                      <label htmlFor="prof-email">Email Address</label>
                      <input
                        id="prof-email"
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, email: e.target.value }))
                        }
                      />
                    </div>
                    <div className="chk-field">
                      <label htmlFor="prof-phone">Mobile Number</label>
                      <input
                        id="prof-phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, phone: e.target.value }))
                        }
                      />
                    </div>
                    <div className="chk-field">
                      <label htmlFor="prof-city">City / District</label>
                      <input
                        id="prof-city"
                        type="text"
                        value={profile.city}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, city: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="prof-form-actions">
                    <button type="submit" className="cart-primary-btn">
                      Save Changes
                    </button>
                    {savedFeedback && (
                      <span className="prof-saved-toast" role="status">
                        ✓ Profile details updated
                      </span>
                    )}
                  </div>
                </form>
              </section>
            )}

            {/* TAB 2: MY ORDERS */}
            {activeTab === 'orders' && (
              <section className="prof-panel" aria-label="Order History">
                <div className="prof-panel-head">
                  <div>
                    <h2 className="prof-panel-title">My Orders</h2>
                    <p className="prof-panel-sub">
                      Track your deliveries or reorder your favourite Sobako essentials in one click.
                    </p>
                  </div>
                </div>

                <div className="prof-orders-list">
                  {SAMPLE_ORDERS.map((order) => (
                    <article key={order.id} className="prof-order-card">
                      <div className="prof-order-top">
                        <div>
                          <strong className="prof-order-id">#{order.id}</strong>
                          <span className="prof-order-date">Placed on {order.date}</span>
                        </div>
                        <span
                          className={`prof-status-pill ${
                            order.status === 'Delivered' ? 'is-delivered' : 'is-transit'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="prof-order-items">
                        {order.items.map((item) => (
                          <div key={item.id} className="prof-order-item-chip">
                            <img src={item.image} alt={item.title} />
                            <div>
                              <strong>{item.title}</strong>
                              <span>Qty {item.qty} · LKR {(item.price * item.qty).toFixed(2)}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="prof-order-bottom">
                        <div className="prof-order-total">
                          <span>Order Total</span>
                          <strong>LKR {order.total.toFixed(2)}</strong>
                        </div>
                        <button
                          type="button"
                          className="pd-outline-cart-btn prof-reorder-btn"
                          onClick={() => handleReorder(order)}
                        >
                          Reorder Items →
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* TAB 3: SAVED WISHLIST */}
            {activeTab === 'wishlist' && (
              <section className="prof-panel" aria-label="Saved Wishlist">
                <div className="prof-panel-head">
                  <div>
                    <h2 className="prof-panel-title">Saved Wishlist</h2>
                    <p className="prof-panel-sub">
                      Your favourite traditional rice and porridge picks ready for checkout.
                    </p>
                  </div>
                </div>

                {displayedWishlist.length === 0 ? (
                  <p className="prof-empty-note">
                    No saved products yet. Tap the heart icon on any Sobako product to save it here.
                  </p>
                ) : (
                  <div className="prof-wishlist-grid">
                    {displayedWishlist.map((item) => (
                      <article key={item.id} className="prof-wish-card">
                        <button
                          type="button"
                          className="cart-remove-btn prof-wish-remove"
                          onClick={() => handleRemoveSaved(item.id)}
                          aria-label={`Remove ${item.title}`}
                        >
                          ×
                        </button>
                        <div className="prof-wish-thumb">
                          <img src={item.image} alt={item.title} />
                        </div>
                        <h3 className="prof-wish-title">{item.title}</h3>
                        <span className="prof-wish-meta">{item.meta}</span>
                        <strong className="prof-wish-price">
                          LKR {item.price.toFixed(2)}
                        </strong>
                        <button
                          type="button"
                          className="prof-wish-add-btn"
                          onClick={() => onAddToCart && onAddToCart(item, 1, true)}
                        >
                          Add to Cart
                        </button>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* TAB 4: DELIVERY ADDRESSES */}
            {activeTab === 'addresses' && (
              <section className="prof-panel" aria-label="Delivery Addresses">
                <div className="prof-panel-head">
                  <div>
                    <h2 className="prof-panel-title">Delivery Addresses</h2>
                    <p className="prof-panel-sub">
                      Manage your saved Sri Lankan delivery locations.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cart-promo-btn"
                    onClick={() => setShowNewAddress((s) => !s)}
                  >
                    {showNewAddress ? 'Cancel' : '+ Add Address'}
                  </button>
                </div>

                {showNewAddress && (
                  <form className="prof-new-addr-form" onSubmit={handleAddAddress}>
                    <div className="chk-fields-grid">
                      <div className="chk-field">
                        <label htmlFor="addr-label">Label *</label>
                        <input
                          id="addr-label"
                          type="text"
                          required
                          placeholder="e.g. Parents' Home"
                          value={newAddress.label}
                          onChange={(e) =>
                            setNewAddress((p) => ({ ...p, label: e.target.value }))
                          }
                        />
                      </div>
                      <div className="chk-field">
                        <label htmlFor="addr-phone">Phone</label>
                        <input
                          id="addr-phone"
                          type="tel"
                          placeholder="+94 77 ..."
                          value={newAddress.phone}
                          onChange={(e) =>
                            setNewAddress((p) => ({ ...p, phone: e.target.value }))
                          }
                        />
                      </div>
                      <div className="chk-field is-full">
                        <label htmlFor="addr-street">Street Address *</label>
                        <input
                          id="addr-street"
                          type="text"
                          required
                          placeholder="House No, Street, Town"
                          value={newAddress.street}
                          onChange={(e) =>
                            setNewAddress((p) => ({ ...p, street: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                    <button type="submit" className="cart-primary-btn">
                      Save Address
                    </button>
                  </form>
                )}

                <div className="prof-addr-grid">
                  {addresses.map((addr) => (
                    <article
                      key={addr.id}
                      className={`prof-addr-card ${addr.isDefault ? 'is-default' : ''}`}
                    >
                      <div className="prof-addr-top">
                        <strong>{addr.label}</strong>
                        {addr.isDefault ? (
                          <span className="prof-default-pill">Default</span>
                        ) : (
                          <button
                            type="button"
                            className="prof-set-default-btn"
                            onClick={() => handleSetDefaultAddress(addr.id)}
                          >
                            Set as Default
                          </button>
                        )}
                      </div>
                      <p className="prof-addr-line">{addr.recipient}</p>
                      <p className="prof-addr-line">{addr.street}</p>
                      <p className="prof-addr-line">{addr.city}</p>
                      <p className="prof-addr-phone">{addr.phone}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* TAB 5: ACCOUNT SETTINGS */}
            {activeTab === 'settings' && (
              <section className="prof-panel" aria-label="Account Settings">
                <div className="prof-panel-head">
                  <div>
                    <h2 className="prof-panel-title">Account Settings</h2>
                    <p className="prof-panel-sub">
                      Manage notifications and communication preferences.
                    </p>
                  </div>
                </div>

                <div className="prof-toggles-list">
                  <label className="prof-toggle-row">
                    <div>
                      <strong>Order &amp; Delivery SMS Updates</strong>
                      <span>Receive real-time courier tracking notifications.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.orderSms}
                      onChange={(e) =>
                        setPrefs((p) => ({ ...p, orderSms: e.target.checked }))
                      }
                    />
                  </label>

                  <label className="prof-toggle-row">
                    <div>
                      <strong>Traditional Recipes &amp; Wellness Notes</strong>
                      <span>Monthly Sri Lankan porridge recipes and harvest stories.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.recipesNews}
                      onChange={(e) =>
                        setPrefs((p) => ({ ...p, recipesNews: e.target.checked }))
                      }
                    />
                  </label>

                  <label className="prof-toggle-row">
                    <div>
                      <strong>Seasonal &amp; Mintpay Promotions</strong>
                      <span>Early access to Sobako festive gift hampers and bundles.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs.mintpayOffers}
                      onChange={(e) =>
                        setPrefs((p) => ({ ...p, mintpayOffers: e.target.checked }))
                      }
                    />
                  </label>
                </div>

                <div className="prof-form-actions">
                  <button
                    type="button"
                    className="cart-primary-btn"
                    onClick={() => {
                      setSettingsSaved(true);
                      setTimeout(() => setSettingsSaved(false), 2400);
                    }}
                  >
                    Save Preferences
                  </button>
                  {settingsSaved && (
                    <span className="prof-saved-toast" role="status">
                      ✓ Preferences saved
                    </span>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
