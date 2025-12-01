import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT } from '../constants';

const FloatingWhatsapp: React.FC = () => {
  const openWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp}`, '_blank');
  };

  return (
    <button
      onClick={openWhatsapp}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-400 text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(74,222,128,0.39)] transition-all duration-300 hover:scale-110 group flex items-center gap-2 overflow-hidden hover:pr-6"
      aria-label="Fale conosco no WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold">
        Fale Conosco
      </span>
    </button>
  );
};

export default FloatingWhatsapp;
