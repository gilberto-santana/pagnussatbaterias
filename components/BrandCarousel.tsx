import React, { useEffect, useRef } from 'react';
import { BRANDS } from '../constants';
import { BadgeCheck } from 'lucide-react';
import { Brand } from '../types';

const CarouselItem = ({ brand }: { brand: Brand }) => {
  return (
    <div className="w-48 h-24 md:w-64 md:h-28 bg-slate-800/40 border border-slate-700 rounded-2xl flex items-center justify-center relative overflow-hidden transition-all duration-500 group-hover:bg-slate-800 group-hover:border-yellow-500/30 group-hover:shadow-lg group-hover:shadow-yellow-500/20 group-hover:-translate-y-1">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/0 via-transparent to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:to-yellow-500/0 transition-all duration-500"></div>
      
      <div className="flex flex-col items-center gap-1 z-10 w-full h-full justify-center p-6">
          {/* Text Only Mode forced as requested */}
          <h3 className="text-2xl md:text-3xl font-bold text-slate-400 group-hover:text-white transition-colors duration-300 tracking-tight text-center">
            {brand.logoText}
          </h3>
          
          <div className="absolute bottom-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
            <BadgeCheck size={12} className="text-yellow-500" />
            <span className="text-[10px] uppercase tracking-wider text-yellow-500 font-bold">Autorizado</span>
          </div>
      </div>
    </div>
  );
};

const BrandCarousel: React.FC = () => {
  // Quadruple the brands list to ensure we have enough items for a smooth loop
  // even on very wide screens (Ultrawide/4K).
  const marqueeItems = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];
  
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      
      const rect = parallaxRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check visibility to optimize: only animate when in view
      if (rect.top < windowHeight && rect.bottom > 0) {
        // Calculate offset based on position in viewport
        // When element is at center of screen, offset is 0
        const distanceToCenter = (rect.top + rect.height / 2) - (windowHeight / 2);
        
        // Parallax intensity (0.15 is subtle but noticeable)
        // A positive factor moves the element in the same direction as scroll (slower relative movement), creating depth.
        const transformY = distanceToCenter * 0.15;
        
        parallaxRef.current.style.transform = `translateY(${transformY}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial calculation
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-12 bg-slate-900 border-t border-slate-800/50 overflow-hidden relative z-20">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center md:hidden">
         <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold">Marcas Parceiras</p>
      </div>

      {/* Container with Parallax Ref */}
      <div 
        ref={parallaxRef}
        className="relative w-full flex overflow-hidden mask-gradient will-change-transform"
      >
        {/* Gradient overlays to smooth edges */}
        <div className="absolute top-0 left-0 w-20 md:w-32 h-full bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-20 md:w-32 h-full bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>

        {/* First Loop */}
        <div 
          className="flex animate-scroll whitespace-nowrap items-center" 
          style={{ animationDuration: '240s' }}
        >
          {marqueeItems.map((brand, index) => (
            <div key={`brand-1-${index}`} className="mx-4 md:mx-8 group cursor-default">
              <CarouselItem brand={brand} />
            </div>
          ))}
        </div>

        {/* Second Loop (Duplicate) */}
        <div 
          className="flex animate-scroll whitespace-nowrap items-center" 
          aria-hidden="true"
          style={{ animationDuration: '240s' }}
        >
          {marqueeItems.map((brand, index) => (
            <div key={`brand-2-${index}`} className="mx-4 md:mx-8 group cursor-default">
               <CarouselItem brand={brand} />
            </div>
          ))}
        </div>

        {/* Third Loop (Duplicate) */}
        <div 
          className="flex animate-scroll whitespace-nowrap items-center" 
          aria-hidden="true"
          style={{ animationDuration: '240s' }}
        >
          {marqueeItems.map((brand, index) => (
            <div key={`brand-3-${index}`} className="mx-4 md:mx-8 group cursor-default">
               <CarouselItem brand={brand} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandCarousel;