import React from 'react';
import { FOUNDERS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://lh3.googleusercontent.com/p/AF1QipNJdB5t1Mv4z5V-rM5Olu57f9UO8p345JMRB0YU=w1360-h1020-rw" 
                alt="Fundadores da Pagnussat Baterias" 
                loading="lazy"
                decoding="async"
                width="680"
                height="850"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="font-bold text-xl">Fundada por</p>
                <p className="text-yellow-400 font-medium">{FOUNDERS}</p>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-yellow-500/30 rounded-2xl -z-0 translate-x-4 translate-y-4"></div>
          </div>
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
              Nossa História
            </div>
            
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Mais de <span className="text-yellow-600">50 anos</span> de tradição e excelência técnica.
            </h2>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A Pagnussat Baterias não é apenas uma loja, é a autoridade local em energia veicular em Marau. Nossa jornada começou com o compromisso de oferecer não apenas produtos, mas soluções definitivas.
            </p>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Diferente de serviços rápidos que apenas trocam peças, nós mergulhamos na raiz do problema. Seja uma falha no alternador, uma fuga de corrente ou uma bateria no fim da vida útil, nossa equipe treinada por Cesar e Flavio Pagnussat garante que você saia com segurança total.
            </p>
            
            <div className="flex gap-8 border-t border-slate-200 pt-8">
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-1">+50</p>
                <p className="text-sm text-slate-500 uppercase tracking-wide">Anos de Mercado</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-1">10k+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wide">Clientes Atendidos</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-slate-900 mb-1">100%</p>
                <p className="text-sm text-slate-500 uppercase tracking-wide">Garantia Técnica</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;