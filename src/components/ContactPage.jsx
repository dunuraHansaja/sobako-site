import React, { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for smooth typewriter-animated input placeholders.
 * Pauses automatically while the user is focused or has typed a value.
 */
function useAnimatedPlaceholder(phrases, isPaused, typingSpeed = 58, pauseMs = 1700) {
  const [text, setText] = useState(phrases[0]);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const currentPhrase = phrases[phraseIdx];

    let timeoutId;
    if (!isDeleting && charIdx < currentPhrase.length) {
      timeoutId = setTimeout(() => {
        setCharIdx((c) => c + 1);
        setText(currentPhrase.slice(0, charIdx + 1));
      }, typingSpeed);
    } else if (!isDeleting && charIdx === currentPhrase.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && charIdx > 0) {
      timeoutId = setTimeout(() => {
        setCharIdx((c) => c - 1);
        setText(currentPhrase.slice(0, charIdx - 1));
      }, typingSpeed * 0.55);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setPhraseIdx((idx) => (idx + 1) % phrases.length);
    }

    return () => clearTimeout(timeoutId);
  }, [phrases, phraseIdx, charIdx, isDeleting, isPaused, typingSpeed, pauseMs]);

  return text;
}

const NAME_PLACEHOLDERS = [
  'Your name',
  'e.g. Nethmi Perera',
  'e.g. Dulana Bandara',
  'e.g. Kavindi Silva',
];

const EMAIL_PLACEHOLDERS = [
  'you@example.com',
  'hello@yourcompany.lk',
  'name@gmail.com',
];

const MESSAGE_PLACEHOLDERS = [
  'Type your message here...',
  'Ask us about our traditional Sri Lankan rice varieties...',
  'Inquire about custom Sobako gift hampers or B2B orders...',
  'Share your feedback or delivery question with our team...',
];

const SUBJECT_TOPICS = [
  {
    value: 'General Inquiry',
    hint: 'Questions about Sobako or our brand',
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16v-4M12 8h.01',
  },
  {
    value: 'Product Information',
    hint: 'Rice varieties, porridge & ingredients',
    icon: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01',
  },
  {
    value: 'Bulk / B2B Wholesale Order',
    hint: 'Retail, hotel & distributor partnerships',
    icon: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6',
  },
  {
    value: 'Custom Gift Hampers',
    hint: 'Corporate & festive gifting',
    icon: 'M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z',
  },
  {
    value: 'Order & Delivery Support',
    hint: 'Track, modify or report an order',
    icon: 'M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  },
  {
    value: 'Feedback & Reviews',
    hint: 'Share your Sobako experience',
    icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  },
];

/* --------------------------------------------------------------------------
   Custom accessible Subject dropdown (replaces the native browser <select>)
   -------------------------------------------------------------------------- */
function SubjectDropdown({ value, onChange, isFocused, onFocusChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const rootRef = useRef(null);
  const listRef = useRef(null);

  const selectedIdx = SUBJECT_TOPICS.findIndex((t) => t.value === value);
  const selected = selectedIdx >= 0 ? SUBJECT_TOPICS[selectedIdx] : null;

  const openMenu = () => {
    setIsOpen(true);
    setActiveIdx(selectedIdx >= 0 ? selectedIdx : 0);
    onFocusChange(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveIdx(-1);
  };

  const choose = (idx) => {
    onChange(SUBJECT_TOPICS[idx].value);
    closeMenu();
  };

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointer = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        closeMenu();
        onFocusChange(false);
      }
    };
    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('touchstart', handlePointer);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('touchstart', handlePointer);
    };
  }, [isOpen, onFocusChange]);

  // Keep keyboard-highlighted option in view
  useEffect(() => {
    if (!isOpen || activeIdx < 0 || !listRef.current) return;
    const el = listRef.current.children[activeIdx];
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [activeIdx, isOpen]);

  const handleKeyDown = (e) => {
    const last = SUBJECT_TOPICS.length - 1;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) openMenu();
        else setActiveIdx((i) => (i >= last ? 0 : i + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) openMenu();
        else setActiveIdx((i) => (i <= 0 ? last : i - 1));
        break;
      case 'Home':
        if (isOpen) {
          e.preventDefault();
          setActiveIdx(0);
        }
        break;
      case 'End':
        if (isOpen) {
          e.preventDefault();
          setActiveIdx(last);
        }
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen && activeIdx >= 0) choose(activeIdx);
        else openMenu();
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          closeMenu();
        }
        break;
      case 'Tab':
        if (isOpen) closeMenu();
        break;
      default:
        break;
    }
  };

  return (
    <div className={`cp-dropdown ${isOpen ? 'is-open' : ''}`} ref={rootRef}>
      <div className="cp-input-shell cp-select-shell">
        <button
          id="cp-subject"
          type="button"
          className={`cp-input cp-select cp-dropdown-trigger ${!selected ? 'is-placeholder' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls="cp-subject-listbox"
          aria-activedescendant={isOpen && activeIdx >= 0 ? `cp-subject-opt-${activeIdx}` : undefined}
          onClick={() => (isOpen ? closeMenu() : openMenu())}
          onKeyDown={handleKeyDown}
          onFocus={() => onFocusChange(true)}
          onBlur={() => {
            if (!isOpen) onFocusChange(false);
          }}
        >
          {selected ? (
            <span className="cp-dropdown-value">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={selected.icon} />
              </svg>
              {selected.value}
            </span>
          ) : (
            'Select a topic'
          )}
        </button>
        <svg
          className="cp-select-chevron"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="cp-focus-line" aria-hidden="true" />
      </div>

      <div className="cp-dropdown-panel" aria-hidden={!isOpen}>
        <p className="cp-dropdown-heading">Choose a topic</p>
        <ul
          id="cp-subject-listbox"
          className="cp-dropdown-list"
          role="listbox"
          aria-labelledby="cp-subject-label"
          ref={listRef}
        >
          {SUBJECT_TOPICS.map((topic, idx) => {
            const isSelected = idx === selectedIdx;
            const isActive = idx === activeIdx;
            return (
              <li
                key={topic.value}
                id={`cp-subject-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                className={`cp-dropdown-option ${isSelected ? 'is-selected' : ''} ${isActive ? 'is-active' : ''}`}
                style={{ '--opt-i': idx }}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(idx)}
              >
                <span className="cp-dropdown-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={topic.icon} />
                  </svg>
                </span>
                <span className="cp-dropdown-text">
                  <span className="cp-dropdown-label">{topic.value}</span>
                  <span className="cp-dropdown-hint">{topic.hint}</span>
                </span>
                <svg className="cp-dropdown-check" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M3 8.5l3.2 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const CONTACT_FAQS = [
  {
    id: 'faq-1',
    q: 'How can I place an order?',
    a: 'Simply browse our Products page, add your favourite Sobako traditional rice or porridge packs to your cart, and complete checkout in just a few clicks.',
  },
  {
    id: 'faq-2',
    q: 'What payment methods do you accept?',
    a: 'We accept Visa, Mastercard, Google Pay, Mintpay (3 interest-free installments), and Cash on Delivery across Sri Lanka.',
  },
  {
    id: 'faq-3',
    q: 'Can I modify or cancel my order?',
    a: 'Yes, you can modify or cancel your order within 2 hours of placing it by calling +94 77 879 9711 or emailing info@sobako.lk with your order number.',
  },
  {
    id: 'faq-4',
    q: 'Do you deliver island-wide?',
    a: 'Please check our delivery information or contact our team to confirm delivery availability in your area.',
  },
  {
    id: 'faq-5',
    q: 'How long does delivery take?',
    a: 'Orders within Colombo and suburbs are delivered within 1–2 working days, and island-wide deliveries typically take 2–4 working days.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  // Default open on 4th FAQ ('Do you deliver island-wide?') matching the reference design
  const [openFaqId, setOpenFaqId] = useState('faq-4');

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  // Scroll-reveal states
  const [infoStripVisible, setInfoStripVisible] = useState(false);
  const [faqVisible, setFaqVisible] = useState(false);
  const infoStripRef = useRef(null);
  const faqRef = useRef(null);

  // Animated placeholders
  const namePlaceholder = useAnimatedPlaceholder(
    NAME_PLACEHOLDERS,
    focusedField === 'fullName' || Boolean(formData.fullName),
    65,
    1800
  );
  const emailPlaceholder = useAnimatedPlaceholder(
    EMAIL_PLACEHOLDERS,
    focusedField === 'email' || Boolean(formData.email),
    60,
    1900
  );
  const messagePlaceholder = useAnimatedPlaceholder(
    MESSAGE_PLACEHOLDERS,
    focusedField === 'message' || Boolean(formData.message),
    44,
    2100
  );

  useEffect(() => {
    const observe = (ref, setter) => {
      if (!ref.current) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setter(true);
          });
        },
        { threshold: 0.16 }
      );
      obs.observe(ref.current);
      return obs;
    };

    const obs1 = observe(infoStripRef, setInfoStripVisible);
    const obs2 = observe(faqRef, setFaqVisible);

    return () => {
      if (obs1) obs1.disconnect();
      if (obs2) obs2.disconnect();
    };
  }, []);

  const handleSubjectFocus = React.useCallback((focused) => {
    setFocusedField((prev) => (focused ? 'subject' : prev === 'subject' ? null : prev));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setIsSubmitted(true);
    setFormData({ fullName: '', email: '', subject: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      {/* ====================================================================
          1. Editorial Contact Header Banner
          ==================================================================== */}
      <section className="cp-header-section" aria-label="Contact Sobako Header">
        <div className="cp-header-bg-accent" aria-hidden="true" />
        <div className="cp-header-container">
          <h1 className="cp-main-heading">
            Get in <em className="cp-heading-highlight">Touch</em> with Sobako
          </h1>
          <p className="cp-main-subtitle">
            Questions about our traditional Sri Lankan rice varieties, gift hampers, or B2B partnerships? Reach out and our team will gladly assist you.
          </p>
        </div>
      </section>

      {/* ====================================================================
          2. Core Contact Info & "Send Us a Message" Card (Matching Mockup)
          ==================================================================== */}
      <section className="cp-form-section" aria-label="Contact Information and Message Form">
        {/* Subtle Botanical Leaf Line-Art Watermark Bottom-Left */}
        <svg className="cp-botanical-watermark" viewBox="0 0 180 180" fill="none" aria-hidden="true">
          <path
            d="M12 168C24 114 64 74 128 54C108 110 72 152 12 168Z"
            stroke="#1f632b"
            strokeWidth="1.6"
            opacity="0.22"
          />
          <path
            d="M12 168C48 134 86 98 128 54"
            stroke="#1f632b"
            strokeWidth="1.3"
            opacity="0.2"
          />
          <path
            d="M28 168C58 148 106 142 154 150C122 172 78 178 28 168Z"
            stroke="#1f632b"
            strokeWidth="1.4"
            opacity="0.18"
          />
        </svg>

        <div className="cp-form-container">
          <div className="cp-split-grid">
            {/* Left Column: Call Us, Email Us, Our Location & Follow Us */}
            <div className="cp-info-col">
              <div className="cp-info-list">
                {/* Call Us */}
                <a href="tel:+94778799711" className="cp-info-item">
                  <span className="cp-info-icon-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="cp-info-text">
                    <span className="cp-info-label">Call Us</span>
                    <span className="cp-info-value">+94 77 879 9711</span>
                  </div>
                </a>

                <hr className="cp-info-divider" />

                {/* Email Us */}
                <a href="mailto:info@sobako.lk" className="cp-info-item">
                  <span className="cp-info-icon-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                      <path d="M3.5 6l8.5 6.5L20.5 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className="cp-info-text">
                    <span className="cp-info-label">Email Us</span>
                    <span className="cp-info-value">info@sobako.lk</span>
                  </div>
                </a>

                <hr className="cp-info-divider" />

                {/* Our Location */}
                <a href="#cp-location-map" className="cp-info-item">
                  <span className="cp-info-icon-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <path
                        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="cp-info-text">
                    <span className="cp-info-label">Our Location</span>
                    <span className="cp-info-value">Colombo, Sri Lanka</span>
                  </div>
                </a>

                <hr className="cp-info-divider" />
              </div>

              {/* Follow Us Circular Outlined Social Buttons */}
              <div className="cp-follow-block">
                <span className="cp-follow-title">Follow Us</span>
                <div className="cp-social-circles">
                  <a href="#facebook" className="cp-social-circle" aria-label="Facebook" title="Facebook">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>
                  <a href="#instagram" className="cp-social-circle" aria-label="Instagram" title="Instagram">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href="#linkedin" className="cp-social-circle" aria-label="LinkedIn" title="LinkedIn">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                    </svg>
                  </a>
                  <a href="#youtube" className="cp-social-circle" aria-label="YouTube" title="YouTube">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated "Send Us a Message" White Card */}
            <div className="cp-form-card">
              <h2 className="cp-card-title">Send Us a Message</h2>

              {isSubmitted ? (
                <div className="cp-success-box" role="status">
                  <div className="cp-success-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>
                    Thank you for reaching out to Sobako. Our team will review your message and get back to you shortly.
                  </p>
                </div>
              ) : (
                <form className="cp-form" onSubmit={handleSubmit}>
                  <div className="cp-form-row-2">
                    {/* Full Name */}
                    <div className={`cp-field ${focusedField === 'fullName' ? 'is-focused' : ''}`}>
                      <label htmlFor="cp-full-name" className="cp-label">
                        Full Name <span className="cp-required">*</span>
                      </label>
                      <div className="cp-input-shell">
                        <input
                          id="cp-full-name"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('fullName')}
                          onBlur={() => setFocusedField(null)}
                          placeholder={namePlaceholder}
                          className="cp-input"
                        />
                        <span className="cp-focus-line" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div className={`cp-field ${focusedField === 'email' ? 'is-focused' : ''}`}>
                      <label htmlFor="cp-email" className="cp-label">
                        Email Address <span className="cp-required">*</span>
                      </label>
                      <div className="cp-input-shell">
                        <input
                          id="cp-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          placeholder={emailPlaceholder}
                          className="cp-input"
                        />
                        <span className="cp-focus-line" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div className={`cp-field cp-field--dropdown ${focusedField === 'subject' ? 'is-focused' : ''}`}>
                    <label htmlFor="cp-subject" id="cp-subject-label" className="cp-label">
                      Subject
                    </label>
                    <SubjectDropdown
                      value={formData.subject}
                      onChange={(val) => setFormData((prev) => ({ ...prev, subject: val }))}
                      isFocused={focusedField === 'subject'}
                      onFocusChange={handleSubjectFocus}
                    />
                  </div>

                  {/* Your Message */}
                  <div className={`cp-field ${focusedField === 'message' ? 'is-focused' : ''}`}>
                    <label htmlFor="cp-message" className="cp-label">
                      Your Message <span className="cp-required">*</span>
                    </label>
                    <div className="cp-input-shell">
                      <textarea
                        id="cp-message"
                        name="message"
                        rows="5"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        placeholder={messagePlaceholder}
                        className="cp-input cp-textarea"
                      />
                      <span className="cp-focus-line" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="btn-send-message">
                    <svg
                      className="cp-send-plane"
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. Dark Forest-Green Customer Care & B2B Quick Support Strip
          ==================================================================== */}
      <section
        ref={infoStripRef}
        className={`cp-hours-strip ${infoStripVisible ? 'is-visible' : ''}`}
        aria-label="Customer Support Hours and Direct Channels"
      >
        <div className="cp-hours-container">
          <div className="cp-hours-grid">
            <div className="cp-hours-card" style={{ transitionDelay: '80ms' }}>
              <span className="cp-hours-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M12 7v5l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="cp-hours-title">Customer Care Hours</h3>
              <p className="cp-hours-desc">
                Monday – Friday: 8:30 AM – 6:00 PM
                <br />
                Saturday: 9:00 AM – 2:00 PM
              </p>
            </div>

            <div className="cp-hours-card" style={{ transitionDelay: '180ms' }}>
              <span className="cp-hours-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="cp-hours-title">Wholesale &amp; B2B Desk</h3>
              <p className="cp-hours-desc">
                Supermarket, hotel &amp; export partnerships across Sri Lanka and worldwide.
              </p>
            </div>

            <div className="cp-hours-card" style={{ transitionDelay: '280ms' }}>
              <span className="cp-hours-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="cp-hours-title">Fast Response</h3>
              <p className="cp-hours-desc">
                Average reply under 2 hours during working days via email or phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. Interactive FAQs & Colombo Location Map Section
          ==================================================================== */}
      <section
        ref={faqRef}
        id="cp-location-map"
        className={`cp-faq-map-section ${faqVisible ? 'is-visible' : ''}`}
        aria-label="Frequently Asked Questions and Office Location"
      >
        <div className="cp-faq-map-container">
          <div className="cp-faq-map-grid">
            {/* Left: Clean Minimalist FAQ Accordion */}
            <div className="cp-faq-col">
              <h2 className="cp-faq-heading">
                <span>Frequently</span>
                <span>
                  Asked <em className="cp-heading-highlight">Questions</em>
                </span>
              </h2>

              <div className="cp-faq-accordion">
                {CONTACT_FAQS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`cp-faq-row ${isOpen ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="cp-faq-row-trigger"
                        onClick={() => toggleFaq(item.id)}
                        aria-expanded={isOpen}
                      >
                        <span className="cp-faq-row-question">{item.q}</span>
                        <span className="cp-faq-row-icon" aria-hidden="true">
                          <svg
                            viewBox="0 0 18 18"
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                          >
                            <path d="M9 3v12M3 9h12" />
                          </svg>
                        </span>
                      </button>

                      <div className="cp-faq-row-collapse">
                        <div className="cp-faq-row-body">
                          <p className="cp-faq-row-answer">{item.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Colombo Location Map Card */}
            <div className="cp-map-col">
              <div className="cp-map-card">
                <div className="cp-map-card-header">
                  <div>
                    <span className="cp-map-badge">Sobako Head Office</span>
                    <h3 className="cp-map-title">Colombo, Sri Lanka</h3>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Colombo,Sri+Lanka"
                    target="_blank"
                    rel="noreferrer"
                    className="cp-directions-link"
                  >
                    Directions →
                  </a>
                </div>
                <div className="cp-map-frame-wrap">
                  <iframe
                    title="Sobako Colombo, Sri Lanka Location Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=79.825%2C6.885%2C79.905%2C6.955&layer=mapnik&marker=6.9271%2C79.8612"
                    className="cp-map-iframe"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
