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
import Footer from './components/Footer.jsx';

function getPageFromHash() {
  if (window.location.hash === '#products-page') return 'products';
  if (window.location.hash === '#recipes-page') return 'recipes';
  if (window.location.hash === '#blogs-page') return 'blogs';
  if (window.location.hash === '#contact-page') return 'contact';
  if (window.location.hash === '#b2b-page') return 'b2b';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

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
      if (page === 'products' || page === 'recipes' || page === 'blogs' || page === 'contact' || page === 'b2b') {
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

  return (
    <div className="page-wrapper">
      <LoadingScreen />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      <main>
        {currentPage === 'products' ? (
          <ProductsPage />
        ) : currentPage === 'recipes' ? (
          <RecipesPage onOpenProducts={() => navigateTo('products')} />
        ) : currentPage === 'blogs' ? (
          <BlogsPage onOpenProducts={() => navigateTo('products')} />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'b2b' ? (
          <B2BPage />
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
