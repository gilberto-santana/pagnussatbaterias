import React, { useState, useEffect } from 'react';
import { BatteryCharging, Menu, X } from 'lucide-react';
import { COMPANY_NAME, CONTACT } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp}`, '_blank');
    setMobileMenuOpen(false);
  };

  // Função para lidar com o clique nos links de navegação
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      // Calcula a posição do elemento compensando a altura do header (aprox 100px)
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Serviços', href: '#services' },
    { name: 'Sobre', href: '#about' },
    { name: 'Marcas', href: '#brands' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white cursor-pointer" onClick={(e) => handleNavClick(e as any, '#home')}>
          <BatteryCharging className={`w-8 h-8 ${isScrolled ? 'text-yellow-500' : 'text-white'}`} />
          <span className="font-bold text-xl tracking-tight">{COMPANY_NAME}</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-white/90 hover:text-yellow-400 transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={openWhatsapp}
            className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 text-sm font-bold py-2.5 px-6 rounded-full transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]"
          >
            Fale Agora
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 p-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-white/90 hover:text-yellow-400 font-medium py-2 block cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={openWhatsapp}
            className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold py-3 px-6 rounded-lg transition-colors w-full text-center mt-2"
          >
            Fale Agora
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;