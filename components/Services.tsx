import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background blur for modern feel */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-300/20 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-yellow-600 uppercase mb-4">Nossa Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Soluções completas em <br />
            <span className="relative inline-block">
              Energia Automotiva
              <span className="absolute bottom-1 left-0 w-full h-2 bg-yellow-400/30 -z-10 rounded-sm"></span>
            </span>
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
            Unimos tecnologia de ponta e peças originais para garantir a confiabilidade que seu veículo precisa para seguir viagem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-white p-8 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 border border-slate-100 hover:border-yellow-400/30 hover:-translate-y-2 flex flex-col h-full overflow-hidden"
            >
              {/* Icon Container with subtle animation */}
              <div className="mb-8 relative">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 group-hover:bg-yellow-500 group-hover:text-white transition-all duration-500 ease-out shadow-sm group-hover:shadow-xl group-hover:shadow-yellow-500/50 group-hover:scale-110">
                  <div className="group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
                    <service.icon size={32} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-yellow-600 transition-colors duration-300">
                {service.title}
              </h4>
              
              <p className="text-slate-500 leading-relaxed text-sm flex-grow">
                {service.description}
              </p>
              
              {/* Interactive bottom border/bar */}
              <div className="mt-8 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 w-0 group-hover:w-full transition-all duration-700 ease-in-out" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;