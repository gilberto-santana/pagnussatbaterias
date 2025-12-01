import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { COMPANY_NAME, CONTACT } from '../constants';

const Hero: React.FC = () => {
  const openWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp}`, '_blank');
  };

  const handleScrollToBrands = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = 'brands';
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 w-full h-full">
        <div className="relative w-full h-full animate-ken-burns">
           {/* Using a high quality car/electrical related image */}
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop" 
            alt="Oficina Mecânica Premium" 
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl opacity-0 animate-[fadeIn_1s_ease-out_forwards] translate-y-4" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          <div className="flex items-center space-x-2 mb-6">
            <span className="h-0.5 w-8 bg-yellow-500"></span>
            <span className="text-yellow-400 font-semibold tracking-wider uppercase text-sm">Desde 1970 em Marau</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Energia que move <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
              sua segurança.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed max-w-xl">
            {COMPANY_NAME} é sinônimo de excelência elétrica. Não deixe seu carro parar. Confie em quem tem mais de 50 anos de estrada.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={openWhatsapp}
              className="group flex items-center justify-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)] transform hover:-translate-y-1"
            >
              Falar no WhatsApp
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            
            <a 
              href="#brands"
              onClick={handleScrollToBrands}
              className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium py-4 px-8 rounded-full border border-white/20 transition-all duration-300 cursor-pointer"
            >
              Conheça as Marcas
              <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-current rounded-full" />
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Hero;