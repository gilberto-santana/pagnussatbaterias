import React from 'react';
import { MapPin, Phone, MessageCircle, Navigation } from 'lucide-react';
import { CONTACT } from '../constants';

const Contact: React.FC = () => {
  const openMaps = () => {
    window.open(CONTACT.mapsLink, '_blank');
  };

  const openWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Contact Info Side */}
          <div className="lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Visite nosso ponto de atendimento
            </h2>
            <p className="text-slate-400 mb-10 text-lg">
              Estamos localizados no coração de Marau. Venha tomar um café conosco enquanto cuidamos do seu veículo.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                  <MapPin className="text-yellow-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Endereço</h4>
                  <p className="text-slate-400">{CONTACT.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                  <Phone className="text-yellow-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Telefone</h4>
                  <p className="text-slate-400">{CONTACT.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                  <MessageCircle className="text-yellow-500" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">WhatsApp</h4>
                  <p className="text-slate-400">Atendimento rápido e direto</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={openWhatsapp}
                className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                Chamar no WhatsApp
              </button>
              
              <button 
                onClick={openMaps}
                className="flex-1 bg-white hover:bg-gray-100 text-slate-900 font-bold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Navigation size={20} />
                Como Chegar
              </button>
            </div>
          </div>

          {/* Map Image / Embed Side */}
          <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full bg-slate-200">
            <iframe
              src="https://maps.google.com/maps?q=Pagnussat%20Baterias%20Marau%20RS&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Pagnussat Baterias"
            />
            {/* Pointer events set to none so it doesn't block map interaction but stays visible */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg flex flex-col items-center animate-bounce">
                <MapPin className="text-red-500 w-8 h-8 mb-2" fill="currentColor" />
                <span className="font-bold text-slate-900 text-sm">Estamos aqui!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;