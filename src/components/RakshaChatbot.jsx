import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  RAKSHA_DEFAULT_CONFIG,
  RAKSHA_QUICK_PROMPTS,
  RAKSHA_PRODUCTS,
  RAKSHA_HEALTH_GOALS,
  RAKSHA_FAQS,
} from '../data/rakshaKnowledge.js';

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function RakshaChatbot({
  currentPage = 'home',
  onNavigate,
  cartItems = [],
  wishlistItems = [],
  onAddToCart,
  onToggleWishlist,
}) {
  const config = RAKSHA_DEFAULT_CONFIG;
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'actions'
  const [greetingDismissed, setGreetingDismissed] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [addedToastId, setAddedToastId] = useState(null);

  // Inline B2B / Support Quote Form state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name: '', company: '', email: '', note: '' });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: RAKSHA_DEFAULT_CONFIG.welcomeMessage,
      time: formatTime(),
      quickReplies: RAKSHA_QUICK_PROMPTS.slice(0, 4),
    },
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cartItems]
  );
  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (item.qty || 1), 0),
    [cartItems]
  );
  const wishlistIds = useMemo(() => wishlistItems.map((w) => w.id), [wishlistItems]);

  // Auto-hide greeting bubble 6 seconds after website loads
  useEffect(() => {
    const timer = setTimeout(() => {
      setGreetingDismissed(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen, activeTab, quoteOpen]);

  // Focus input when opening chat
  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [isOpen, activeTab]);

  // Close on Escape + lock background body scroll on mobile when open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);

    const isMobile = window.innerWidth <= 640;
    const prevOverflow = document.body.style.overflow;
    if (isMobile) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', onKey);
      if (isMobile) {
        document.body.style.overflow = prevOverflow;
      }
    };
  }, [isOpen]);

  const handleQuickAddToCart = (product) => {
    if (onAddToCart) {
      onAddToCart(product, 1, false);
    }
    setAddedToastId(product.id);
    setTimeout(() => setAddedToastId(null), 1600);
  };

  const buildBotReply = (rawText) => {
    const q = rawText.trim().toLowerCase();

    // 1. Greetings
    if (/^(hi|hello|hey|ayubowan|good morning|good afternoon|good evening|vanakkam)\b/.test(q)) {
      return {
        text: `Ayubowan! I'm **${config.botName}**. How can I help you today? You can ask for product recommendations, recipes, cart status, or B2B exports.`,
        quickReplies: RAKSHA_QUICK_PROMPTS.slice(0, 4),
      };
    }

    // 3. Cart status / Checkout
    if (/\b(cart|bag|basket|checkout|order summary)\b/.test(q)) {
      if (cartCount === 0) {
        return {
          text: 'Your cart is currently empty. Would you like me to recommend our bestselling traditional rice or herbal kenda?',
          products: RAKSHA_PRODUCTS.slice(0, 2),
          actions: [{ label: 'Browse All Products', page: 'products' }],
        };
      }
      const listSummary = cartItems
        .map((item) => `• ${item.title} × ${item.qty} (LKR ${(item.price * item.qty).toLocaleString()})`)
        .join('\n');
      return {
        text: `You have **${cartCount} item${cartCount > 1 ? 's' : ''}** in your cart (Subtotal: **LKR ${cartSubtotal.toLocaleString()}**):\n${listSummary}`,
        actions: [
          { label: 'Open Cart', page: 'cart' },
          { label: 'Proceed to Checkout', page: 'checkout' },
        ],
      };
    }

    // 4. Wishlist
    if (/\b(wishlist|saved|favourites|favorites|liked)\b/.test(q)) {
      if (wishlistItems.length === 0) {
        return {
          text: 'Your wishlist is empty right now. Tap the heart icon on any Sobako product to save it for later!',
          actions: [{ label: 'Explore Products', page: 'products' }],
        };
      }
      return {
        text: `You have **${wishlistItems.length} saved item${wishlistItems.length > 1 ? 's' : ''}** in your wishlist, including ${wishlistItems
          .slice(0, 3)
          .map((i) => i.title)
          .join(', ')}.`,
        actions: [{ label: 'Open Wishlist', page: 'wishlist' }],
      };
    }

    // 5. Direct Navigation intents
    if (/\b(profile|account|my orders|track order)\b/.test(q)) {
      return {
        text: 'You can view your recent orders, delivery addresses, and saved items in your Customer Profile.',
        actions: [{ label: 'Open My Profile', page: 'profile' }],
      };
    }
    if (/\b(blog|blogs|article|story|stories|read)\b/.test(q)) {
      return {
        text: 'Discover stories on Sri Lankan heirloom grains, farming heritage, and Ayurvedic wellness in our Blogs section.',
        actions: [{ label: 'Read Sobako Blogs', page: 'blogs' }],
      };
    }
    if (/\b(about us|who are you|company|heritage|brand)\b/.test(q)) {
      return {
        text: 'Sobako celebrates authentic Sri Lankan traditional rice and herbal wellness — sustainably sourced from local farmers and crafted without preservatives.',
        actions: [{ label: 'About Sobako', page: 'about' }],
      };
    }

    // 6. Health goal recommendations
    for (const goal of RAKSHA_HEALTH_GOALS) {
      if (goal.keywords.some((kw) => q.includes(kw))) {
        const matchedProducts = RAKSHA_PRODUCTS.filter((p) => goal.productIds.includes(p.id));
        return {
          text: goal.summary,
          products: matchedProducts,
          actions: [{ label: 'View All Products', page: 'products' }],
          quickReplies: ['How to cook porridge?', 'Check my cart', 'Where to buy Sobako?'],
        };
      }
    }

    // 7. Specific product search
    const matchedProducts = RAKSHA_PRODUCTS.filter((p) => {
      const hay = `${p.title} ${p.subtitle} ${p.category} ${p.tags.join(' ')}`.toLowerCase();
      return q
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !['show', 'need', 'want', 'best', 'price', 'what', 'have', 'for', 'the', 'and'].includes(w))
        .some((word) => hay.includes(word));
    });

    if (matchedProducts.length > 0) {
      return {
        text: `Here ${matchedProducts.length === 1 ? 'is the Sobako product' : 'are the Sobako products'} matching your request. You can add them directly to your cart right here:`,
        products: matchedProducts.slice(0, 3),
        actions: [{ label: 'Browse Full Catalog', page: 'products' }],
      };
    }

    // 8. Built-in FAQs (Cooking, Delivery, Payment, Stores, B2B, Organic, Contact)
    for (const faq of RAKSHA_FAQS) {
      if (faq.keywords.some((kw) => q.includes(kw))) {
        return {
          text: faq.answer,
          actions: faq.action ? [faq.action] : [],
          openQuoteForm: Boolean(faq.openQuoteForm),
          quickReplies: ['Show herbal kenda', 'Best rice for diabetics?', 'Check my cart'],
        };
      }
    }

    // 9. General "products / shop / price" browse
    if (/\b(product|products|shop|buy|price|catalog|all items|menu)\b/.test(q)) {
      return {
        text: 'Here are some of our most-loved Sobako heritage staples. Tap **+ Add** to put any item straight into your cart!',
        products: RAKSHA_PRODUCTS.slice(0, 3),
        actions: [{ label: 'Open Products Page', page: 'products' }],
      };
    }

    // 10. Friendly fallback with helpful options
    return {
      text: `I’d love to help with that! Try asking about **traditional rice**, **herbal kenda**, **diabetic-friendly options**, **cooking recipes**, **delivery & Mintpay**, or **B2B exports** — or pick a shortcut below.`,
      actions: [
        { label: 'Shop Products', page: 'products' },
        { label: 'View Recipes', page: 'recipes' },
        { label: 'Contact Support', page: 'contact' },
      ],
      quickReplies: RAKSHA_QUICK_PROMPTS.slice(0, 4),
    };
  };

  const sendMessage = (text) => {
    const trimmed = String(text || '').trim();
    if (!trimmed) return;

    setActiveTab('chat');
    setInputVal('');
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: formatTime(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const delay = Math.max(80, Number(config.typingDelayMs) || 350);
    setTimeout(() => {
      const reply = buildBotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: reply.text,
          products: reply.products || null,
          actions: reply.actions || null,
          quickReplies: config.showQuickReplies ? reply.quickReplies || null : null,
          openQuoteForm: reply.openQuoteForm || false,
          time: formatTime(),
        },
      ]);
      if (reply.openQuoteForm) {
        setQuoteOpen(true);
        setQuoteSubmitted(false);
      }
      setIsTyping(false);
    }, delay);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputVal);
  };

  const handleClearChat = () => {
    setQuoteOpen(false);
    setQuoteSubmitted(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: config.welcomeMessage,
        time: formatTime(),
        quickReplies: config.showQuickReplies ? RAKSHA_QUICK_PROMPTS.slice(0, 4) : null,
      },
    ]);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.name.trim() || !quoteForm.email.trim()) return;
    setQuoteSubmitted(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `b-quote-${Date.now()}`,
        sender: 'bot',
        text: `Thank you, **${quoteForm.name.trim()}**! Our Export Desk has received your inquiry (${quoteForm.email.trim()}) and will respond within 24 hours.`,
        actions: [{ label: 'Explore B2B Catalog', page: 'b2b-catalog' }],
        time: formatTime(),
      },
    ]);
    setQuoteForm({ name: '', company: '', email: '', note: '' });
  };

  const renderFormattedText = (text) => {
    // Simple bold (**word**) & newline renderer
    return text.split('\n').map((line, lineIdx) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <React.Fragment key={lineIdx}>
          {parts.map((part, idx) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={idx}>{part.slice(2, -2)}</strong>
            ) : (
              <React.Fragment key={idx}>{part}</React.Fragment>
            )
          )}
          {lineIdx < text.split('\n').length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  const handleNavClick = (page) => {
    if (onNavigate) onNavigate(page);
    if (window.innerWidth <= 640) {
      setIsOpen(false);
    }
  };

  return (
    <div className={`raksha-root ${isOpen ? 'is-open' : ''}`} aria-live="polite">
      {/* Dismissible Proactive Greeting Tooltip */}
      {!isOpen && config.showGreetingBubble && !greetingDismissed && (
        <div className="raksha-greeting-bubble" role="status">
          <div className="raksha-greeting-top">
            <span className="raksha-greeting-badge">
              <span className="raksha-greeting-live-dot" aria-hidden="true" />
              {config.botName}
            </span>
            <button
              type="button"
              className="raksha-greeting-close"
              onClick={() => setGreetingDismissed(true)}
              aria-label="Dismiss greeting"
            >
              ×
            </button>
          </div>
          <button
            type="button"
            className="raksha-greeting-text"
            onClick={() => {
              setIsOpen(true);
              setGreetingDismissed(true);
            }}
          >
            <span className="raksha-greeting-msg">Need help?</span>
          </button>
        </div>
      )}

      {/* Floating Raksha Launcher Button */}
      <button
        type="button"
        className={`raksha-launcher ${isOpen ? 'is-active' : ''}`}
        onClick={() => {
          setIsOpen((prev) => !prev);
          setGreetingDismissed(true);
        }}
        aria-label={isOpen ? `Close ${config.botName} assistant` : `Chat with ${config.botName}`}
        aria-expanded={isOpen}
      >
        <span className="raksha-launcher-ring" aria-hidden="true" />
        {isOpen ? (
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <>
            <img src={config.avatar} alt={config.botName} className="raksha-launcher-avatar" />
            <span
              className={`raksha-status-dot ${config.status === 'online' ? 'is-online' : 'is-away'}`}
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {/* Chat Drawer / Window */}
      {isOpen && (
        <aside
          className={`raksha-window ${isExpanded ? 'is-expanded' : ''}`}
          role="dialog"
          aria-label={`${config.botName} Assistant`}
        >
          {/* Header */}
          <header className="raksha-header">
            <div className="raksha-header-brand">
              <div className="raksha-avatar-wrap">
                <img src={config.avatar} alt={config.botName} className="raksha-header-avatar" />
                <span
                  className={`raksha-avatar-dot ${config.status === 'online' ? 'is-online' : 'is-away'}`}
                />
              </div>
              <div className="raksha-header-meta">
                <h2 className="raksha-header-name">{config.botName}</h2>
                <span className="raksha-header-status">
                  {config.status === 'online' ? 'Online • Instant Heritage Support' : 'Away • Leave a message'}
                </span>
              </div>
            </div>

            <div className="raksha-header-actions">
              <button
                type="button"
                className="raksha-icon-btn"
                onClick={handleClearChat}
                title="New conversation"
                aria-label="New conversation"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className="raksha-icon-btn raksha-expand-btn"
                onClick={() => setIsExpanded((prev) => !prev)}
                title={isExpanded ? 'Compact view' : 'Expand view'}
                aria-label={isExpanded ? 'Compact view' : 'Expand view'}
              >
                {isExpanded ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className="raksha-icon-btn"
                onClick={() => setIsOpen(false)}
                title="Close"
                aria-label="Close chat"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </header>

          {/* 2-Mode Navigation Bar: Chat | Quick Menu */}
          <nav className="raksha-tabs" role="tablist" aria-label="Raksha sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'chat'}
              className={`raksha-tab ${activeTab === 'chat' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              Chat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'actions'}
              className={`raksha-tab ${activeTab === 'actions' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('actions')}
            >
              Quick Menu
            </button>
          </nav>

          {/* TAB 1: CONVERSATIONAL CHAT */}
          {activeTab === 'chat' && (
            <>
              <div className="raksha-messages">
                {messages.map((msg) => (
                  <div key={msg.id} className={`raksha-msg-row ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}>
                    {msg.sender === 'bot' && (
                      <img src={config.avatar} alt="" aria-hidden="true" className="raksha-msg-avatar" />
                    )}
                    <div className="raksha-msg-col">
                      <div className={`raksha-bubble ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}>
                        {renderFormattedText(msg.text)}
                      </div>

                      {/* Interactive Product Recommendation Cards */}
                      {msg.products && msg.products.length > 0 && (
                        <div className="raksha-product-list">
                          {msg.products.map((prod) => {
                            const isWished = wishlistIds.includes(prod.id);
                            const justAdded = addedToastId === prod.id;
                            return (
                              <div key={prod.id} className="raksha-product-card">
                                <img src={prod.image} alt={prod.title} className="raksha-product-img" />
                                <div className="raksha-product-info">
                                  <span className="raksha-product-title">{prod.title}</span>
                                  <span className="raksha-product-meta">{prod.meta}</span>
                                  <span className="raksha-product-price">LKR {prod.price.toLocaleString()}.00</span>
                                </div>
                                <div className="raksha-product-btns">
                                  <button
                                    type="button"
                                    className={`raksha-mini-add ${justAdded ? 'is-added' : ''}`}
                                    onClick={() => handleQuickAddToCart(prod)}
                                  >
                                    {justAdded ? 'Added ✓' : '+ Cart'}
                                  </button>
                                  <button
                                    type="button"
                                    className={`raksha-mini-wish ${isWished ? 'is-wished' : ''}`}
                                    onClick={() => onToggleWishlist && onToggleWishlist(prod)}
                                    aria-label="Toggle wishlist"
                                    title="Save to wishlist"
                                  >
                                    {isWished ? '♥' : '♡'}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Navigation Action Pills */}
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="raksha-action-row">
                          {msg.actions.map((act, i) => (
                            <button
                              key={i}
                              type="button"
                              className="raksha-action-btn"
                              onClick={() => handleNavClick(act.page)}
                            >
                              <span>{act.label}</span>
                              <span aria-hidden="true">→</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Quick Reply Chips */}
                      {msg.quickReplies && msg.quickReplies.length > 0 && (
                        <div className="raksha-chips-row">
                          {msg.quickReplies.map((chip, i) => (
                            <button
                              key={i}
                              type="button"
                              className="raksha-chip"
                              onClick={() => sendMessage(chip)}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      )}

                      <span className="raksha-msg-time">{msg.time}</span>
                    </div>
                  </div>
                ))}

                {/* Inline B2B / Export Quote Mini-Form */}
                {quoteOpen && !quoteSubmitted && (
                  <form className="raksha-quote-card" onSubmit={handleQuoteSubmit}>
                    <div className="raksha-quote-head">
                      <strong>Quick Export / B2B Inquiry</strong>
                      <button
                        type="button"
                        className="raksha-quote-close"
                        onClick={() => setQuoteOpen(false)}
                        aria-label="Close form"
                      >
                        ×
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Your Name *"
                      required
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="Company / Country"
                      value={quoteForm.company}
                      onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })}
                    />
                    <input
                      type="email"
                      placeholder="Business Email *"
                      required
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                    />
                    <textarea
                      rows="2"
                      placeholder="Products & estimated quantity..."
                      value={quoteForm.note}
                      onChange={(e) => setQuoteForm({ ...quoteForm, note: e.target.value })}
                    />
                    <button type="submit" className="raksha-quote-submit">
                      Send to Export Desk
                    </button>
                  </form>
                )}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="raksha-msg-row is-bot">
                    <img src={config.avatar} alt="" aria-hidden="true" className="raksha-msg-avatar" />
                    <div className="raksha-bubble is-bot raksha-typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input Bar */}
              <form className="raksha-input-bar" onSubmit={handleFormSubmit}>
                <input
                  ref={inputRef}
                  type="text"
                  className="raksha-input"
                  placeholder={`Ask ${config.botName} anything...`}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  aria-label="Type your message"
                />
                <button
                  type="submit"
                  className="raksha-send-btn"
                  disabled={!inputVal.trim()}
                  aria-label="Send message"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            </>
          )}

          {/* TAB 2: QUICK MENU / CONCIERGE SHORTCUTS */}
          {activeTab === 'actions' && (
            <div className="raksha-panel-body">
              <div className="raksha-live-strip">
                <button type="button" className="raksha-stat-card" onClick={() => handleNavClick('cart')}>
                  <span className="raksha-stat-val">{cartCount}</span>
                  <span className="raksha-stat-lbl">Cart (LKR {cartSubtotal.toLocaleString()})</span>
                </button>
                <button type="button" className="raksha-stat-card" onClick={() => handleNavClick('wishlist')}>
                  <span className="raksha-stat-val">{wishlistItems.length}</span>
                  <span className="raksha-stat-lbl">Wishlist Items</span>
                </button>
              </div>

              <h3 className="raksha-panel-heading">Find by Wellness Goal</h3>
              <div className="raksha-goal-grid">
                {RAKSHA_HEALTH_GOALS.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    className="raksha-goal-btn"
                    onClick={() => sendMessage(goal.query)}
                  >
                    {goal.label}
                  </button>
                ))}
              </div>

              <h3 className="raksha-panel-heading">Jump to Page</h3>
              <div className="raksha-nav-grid">
                {[
                  { label: 'Products Store', page: 'products' },
                  { label: 'Recipes & Videos', page: 'recipes' },
                  { label: 'B2B & Exports', page: 'b2b' },
                  { label: 'B2B Catalog', page: 'b2b-catalog' },
                  { label: 'Sobako Blogs', page: 'blogs' },
                  { label: 'About Us', page: 'about' },
                  { label: 'My Profile', page: 'profile' },
                  { label: 'Contact Us', page: 'contact' },
                ].map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    className={`raksha-nav-pill ${currentPage === item.page ? 'is-current' : ''}`}
                    onClick={() => handleNavClick(item.page)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <h3 className="raksha-panel-heading">Instant Support</h3>
              <div className="raksha-support-box">
                <p>
                  <strong>Phone:</strong> {config.supportPhone}
                </p>
                <p>
                  <strong>Email:</strong> {config.supportEmail}
                </p>
                <button
                  type="button"
                  className="raksha-action-btn raksha-full-btn"
                  onClick={() => {
                    setActiveTab('chat');
                    setQuoteOpen(true);
                    setQuoteSubmitted(false);
                  }}
                >
                  Open Quick B2B / Export Quote Form →
                </button>
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
