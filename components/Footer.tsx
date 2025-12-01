import React, { useState } from 'react';
import { COMPANY_NAME } from '../constants';
import { Share2, Check } from 'lucide-react';

const Footer: React.FC = () => {
  const [isShared, setIsShared] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: COMPANY_NAME,
      text: 'Conheça a Pagnussat Baterias - Autoridade em energia veicular e elétrica automotiva.',
      url: window.location.href,
    };

    // Try native share (mobile), fallback to clipboard (desktop)
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled or error, ignore
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setIsShared(true);
        setTimeout(() => setIsShared(false), 2500);
      } catch (err) {
        console.error('Failed to copy', err);
      }
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-white font-bold text-xl mb-1">{COMPANY_NAME}</h3>
          <p className="text-sm">Tradição e Qualidade em Marau, RS.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-6">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-yellow-500 px-4 py-2 rounded-full text-sm font-medium border border-slate-800 hover:border-yellow-500/30 transition-all duration-300 group"
            title="Compartilhar página"
          >
            {isShared ? (
              <>
                <Check size={16} className="text-green-500" />
                <span className="text-green-500">Link Copiado</span>
              </>
            ) : (
              <>
                <Share2 size={16} className="group-hover:scale-110 transition-transform" />
                <span>Compartilhar</span>
              </>
            )}
          </button>
          
          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;