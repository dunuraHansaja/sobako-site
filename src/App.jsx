import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import ProductsSection from './components/ProductsSection.jsx';

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ProductsSection />
      </main>
    </div>
  );
}
