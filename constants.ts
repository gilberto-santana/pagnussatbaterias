import { Battery, Zap, Wrench, ShieldCheck } from 'lucide-react';
import { ServiceItem, Brand, ContactInfo } from './types';

export const COMPANY_NAME = "Pagnussat Baterias";
export const FOUNDERS = "Cesar e Flavio Pagnussat";

// Placeholder contact info - normally this would be real data
export const CONTACT: ContactInfo = {
  phone: "(54) 3342-1819",
  whatsapp: "5554999999999", // Format for API
  address: "Av. Julio Borella, 318 - Centro, Marau - RS, 99150-000",
  mapsLink: "https://www.google.com/maps/dir/?api=1&destination=Pagnussat+Baterias+Marau+RS"
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Revenda de Baterias",
    description: "Trabalhamos com marcas premium (Bosch, Heliar, Moura). Instalação gratuita e garantia de partida perfeita para seu carro.",
    icon: Battery
  },
  {
    title: "Elétrica Automotiva",
    description: "Diagnóstico computadorizado que identifica a raiz do problema elétrico, evitando trocas de peças desnecessárias.",
    icon: Zap
  },
  {
    title: "Manutenção de Partida",
    description: "Reparo especializado em motores de arranque e alternadores, recuperando a potência original do sistema.",
    icon: Wrench
  },
  {
    title: "Peças e Acessórios",
    description: "Mix completo de componentes elétricos e iluminação com a qualidade e durabilidade que a estrada exige.",
    icon: ShieldCheck
  }
];

export const BRANDS: Brand[] = [
  { 
    name: "Bosch", 
    logoText: "BOSCH", 
    // Force text fallback
    logoUrl: undefined
  },
  { 
    name: "Heliar", 
    logoText: "HELIAR"
    // Forced text display
  },
  { 
    name: "ACDelco", 
    logoText: "ACDELCO", 
    // Fallback to text as requested due to broken image
    logoUrl: undefined 
  },
  { 
    name: "Mil Léguas", 
    logoText: "MIL LÉGUAS",
    // Fallback to text
    logoUrl: undefined
  }
];