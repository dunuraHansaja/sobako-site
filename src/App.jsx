import React, { useState, useEffect, useCallback } from 'react';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import ProductsSection from './components/ProductsSection.jsx';
import RecipesSection from './components/RecipesSection.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import AvailabilitySection from './components/AvailabilitySection.jsx';
import ProductsPage from './components/ProductsPage.jsx';
import RecipesPage from './components/RecipesPage.jsx';
import BlogsPage from './components/BlogsPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import B2BPage from './components/B2BPage.jsx';
import AboutPage from './components/AboutPage.jsx';
import CartPage from './components/CartPage.jsx';
import CheckoutPage from './components/CheckoutPage.jsx';
import Footer from './components/Footer.jsx';

const INITIAL_CART = [
  {
    id: 'p-1',
    title: 'Rice Mix Porridge Sri Lanka',
    subtitle: 'Nutritious Rice Blend',
    category: 'Porridge',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-2.png',
    qty: 1,
  },
];

function getPageFromHash() {
  if (window.location.hash === '#products-page') return 'products';
  if (window.location.hash === '#recipes-page') return 'recipes';
  if (window.location.hash === '#blogs-page') return 'blogs';
  if (window.location.hash === '#contact-page') return 'contact';
  if (window.location.hash === '#b2b-page') return 'b2b';
  if (window.location.hash === '#about-page') return 'about';
  if (window.location.hash === '#cart-page') return 'cart';
  if (window.location.hash === '#checkout-page') return 'checkout';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [buyNowItem, setBuyNowItem] = useState(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // Keep browser Back/Forward buttons synced with page state
  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setCurrentPage(nextPage);
      if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback(
    (page, sectionId = null) => {
      if (
        page === 'products' ||
        page === 'recipes' ||
        page === 'blogs' ||
        page === 'contact' ||
        page === 'b2b' ||
        page === 'about' ||
        page === 'cart' ||
        page === 'checkout'
      ) {
        const targetHash = `#${page}-page`;
        setCurrentPage(page);
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Navigating to Home (optionally to a specific section on Home)
      const wasAwayFromHome = currentPage !== 'home';
      setCurrentPage('home');

      if (sectionId) {
        window.history.pushState(null, '', `#${sectionId}`);
        setTimeout(
          () => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          },
          wasAwayFromHome ? 80 : 0
        );
      } else {
        window.history.pushState(null, '', '#');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPage]
  );

  const handleAddToCartAndOpen = useCallback(
    (product, qty = 1, openCart = true) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            title: product.title,
            subtitle: product.subtitle || '',
            category: product.category || '',
            meta: product.meta || '200g | 10 servings',
            price: product.price,
            image: product.image,
            qty,
          },
        ];
      });
      setBuyNowItem(null);
      if (openCart) navigateTo('cart');
    },
    [navigateTo]
  );

  const handleBuyNow = useCallback(
    (product, qty = 1) => {
      setBuyNowItem({
        id: product.id,
        title: product.title,
        subtitle: product.subtitle || '',
        category: product.category || '',
        meta: product.meta || '200g | 10 servings',
        price: product.price,
        image: product.image,
        qty,
      });
      navigateTo('checkout');
    },
    [navigateTo]
  );

  const handleUpdateCartQty = useCallback((id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i))
      );
    }
  }, []);

  const handleRemoveCartItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleOrderComplete = useCallback(() => {
    if (buyNowItem) {
      setBuyNowItem(null);
    } else {
      setCartItems([]);
    }
  }, [buyNowItem]);

  return (
    <div className="page-wrapper">
      <LoadingScreen />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} cartCount={cartCount} />
      <main>
        {currentPage === 'products' ? (
          <ProductsPage
            onAddToCart={handleAddToCartAndOpen}
            onBuyNow={handleBuyNow}
          />
        ) : currentPage === 'recipes' ? (
          <RecipesPage onOpenProducts={() => navigateTo('products')} />
        ) : currentPage === 'blogs' ? (
          <BlogsPage onOpenProducts={() => navigateTo('products')} />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'b2b' ? (
          <B2BPage />
        ) : currentPage === 'about' ? (
          <AboutPage
            onOpenProducts={() => navigateTo('products')}
            onOpenContact={() => navigateTo('contact')}
          />
        ) : currentPage === 'cart' ? (
          <CartPage
            cartItems={cartItems}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onProceedToCheckout={() => {
              setBuyNowItem(null);
              navigateTo('checkout');
            }}
            onContinueShopping={() => navigateTo('products')}
          />
        ) : currentPage === 'checkout' ? (
          <CheckoutPage
            items={buyNowItem ? [buyNowItem] : cartItems}
            onBackToCart={() => {
              setBuyNowItem(null);
              navigateTo('cart');
            }}
            onContinueShopping={() => navigateTo('products')}
            onOrderComplete={handleOrderComplete}
          />
        ) : (
          <>
            <Hero onOpenProducts={() => navigateTo('products')} />
            <AboutSection />
            <ProductsSection onOpenProducts={() => navigateTo('products')} />
            <RecipesSection onOpenRecipes={() => navigateTo('recipes')} />
            <TestimonialsSection onOpenContact={() => navigateTo('contact')} />
            <AvailabilitySection onOpenProducts={() => navigateTo('products')} />
          </>
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
