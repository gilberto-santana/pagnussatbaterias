import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Brands from './components/Brands';
import BrandCarousel from './components/BrandCarousel';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsapp from './components/FloatingWhatsapp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-yellow-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Brands />
        <BrandCarousel />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
};

export default App;