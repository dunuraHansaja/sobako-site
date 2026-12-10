import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import ProductsSection from './components/ProductsSection.jsx';
import RecipesSection from './components/RecipesSection.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import AvailabilitySection from './components/AvailabilitySection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ProductsSection />
        <RecipesSection />
        <TestimonialsSection />
        <AvailabilitySection />
      </main>
      <Footer />
    </div>
  );
}
