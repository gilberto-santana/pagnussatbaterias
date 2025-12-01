import React, { useState } from 'react';
import { BRANDS } from '../constants';
import { Brand } from '../types';

const BrandLogo = ({ brand }: { brand: Brand }) => {
  const [imgError, setImgError] = useState(false);

  if (brand.logoUrl && !imgError) {
    return (
      <div className="relative h-16 w-32 md:h-20 md:w-48 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <img 
          src={brand.logoUrl} 
          alt={brand.name} 
          loading="lazy"
          onError={() => setImgError(true)}
          className="max-h-full max-w-full object-contain filter grayscale brightness-0 invert opacity-60 transition-all duration-500 group-hover:filter-none group-hover:opacity-100 group-hover:brightness-110"
        />
      </div>
    );
  }

  return (
    <h3 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 hover:to-white transition-all duration-300 cursor-default select-none tracking-tighter">
      {brand.logoText}
    </h3>
  );
};

const Brands: React.FC = () => {
  return (
    <section id="brands" className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-slate-400 text-sm font-medium tracking-widest uppercase mb-12">
          Trabalhamos exclusivamente com marcas premium
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {BRANDS.map((brand, index) => (
            <div key={index} className="group relative flex items-center justify-center p-4">
               <BrandLogo brand={brand} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;