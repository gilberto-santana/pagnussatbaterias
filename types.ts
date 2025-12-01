import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface Brand {
  name: string;
  logoText: string; // Using text representation since we don't have real SVGs
  logoUrl?: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  address: string;
  mapsLink: string;
}