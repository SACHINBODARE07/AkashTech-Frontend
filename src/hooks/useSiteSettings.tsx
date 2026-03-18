import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface SiteSettings {
  company_name: string;
  tagline: string;
  logo: string;
  favicon: string;
  contact_email: string;
  contact_phone: string;
  address: string;
  social_links: {
    twitter: string;
    linkedin: string;
    github: string;
    instagram: string;
    facebook: string;
  };
  hero_title: string;
  hero_subtitle: string;
  hero_badge: string;
  stats: {
    clients: string;
    products: string;
    experience: string;
    team_members: string;
    projects_delivered: string;
    countries_served: string;
  };
  about_description: string;
  about_description_2: string;
  services: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    company: string;
    content: string;
    rating: number;
    initials: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  clients_list: Array<{
    name: string;
    logo: string;
  }>;
  whatsapp_number: string;
}

const defaultSettings: SiteSettings = {
  company_name: 'AkashTech',
  tagline: 'Building Tomorrow\'s Technology Today',
  logo: '',
  favicon: '',
  contact_email: 'hello@akashtech.com',
  contact_phone: '+1 (555) 123-4567',
  address: 'San Francisco, CA',
  social_links: {
    twitter: '#',
    linkedin: '#',
    github: '#',
    instagram: '#',
    facebook: '#',
  },
  hero_title: 'Innovative Software Solutions',
  hero_subtitle: 'Looking for the best software development company? We build professional websites, eCommerce platforms, Mobile Apps, and modern user-friendly designs — everything your business needs, all in one place.',
  hero_badge: '#1 Software Solutions Provider',
  stats: {
    clients: '2300+',
    products: '20+',
    experience: '5+',
    team_members: '50+',
    projects_delivered: '100+',
    countries_served: '20+',
  },
  about_description: 'AkashTech is a forward-thinking software development company dedicated to transforming businesses through innovative digital solutions. With a team of 50+ passionate experts, we blend creativity with technical excellence.',
  about_description_2: 'Founded with a vision to democratize technology, we\'ve helped 2,300+ startups and enterprises achieve their digital ambitions. Our approach combines cutting-edge technologies with proven methodologies to deliver results that exceed expectations.',
  services: [],
  testimonials: [],
  faqs: [],
  clients_list: [],
  whatsapp_number: '',
};

interface SiteSettingsContextType {
  settings: SiteSettings;
  loading: boolean;
  refetch: () => void;
}

const SiteSettingsContext = createContext<SiteSettingsContextType>({
  settings: defaultSettings,
  loading: true,
  refetch: () => {},
});

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const response = await fetch(`${API_URL}/settings/public`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      
      const merged = { ...defaultSettings };
      
      if (data.settings && Array.isArray(data.settings)) {
        data.settings.forEach((setting: { key: string; value: unknown }) => {
          switch (setting.key) {
            case 'company_name':
              merged.company_name = (setting.value as string) || merged.company_name;
              break;
            case 'tagline':
              merged.tagline = (setting.value as string) || merged.tagline;
              break;
            case 'logo':
              merged.logo = (setting.value as string) || merged.logo;
              break;
            case 'favicon':
              merged.favicon = (setting.value as string) || merged.favicon;
              break;
            case 'contact_email':
              merged.contact_email = (setting.value as string) || merged.contact_email;
              break;
            case 'contact_phone':
              merged.contact_phone = (setting.value as string) || merged.contact_phone;
              break;
            case 'address':
              merged.address = (setting.value as string) || merged.address;
              break;
            case 'social_links':
              merged.social_links = { ...merged.social_links, ...(setting.value as Record<string, string>) };
              break;
            case 'hero_title':
              merged.hero_title = (setting.value as string) || merged.hero_title;
              break;
            case 'hero_subtitle':
              merged.hero_subtitle = (setting.value as string) || merged.hero_subtitle;
              break;
            case 'hero_badge':
              merged.hero_badge = (setting.value as string) || merged.hero_badge;
              break;
            case 'stats':
              merged.stats = { ...merged.stats, ...(setting.value as Record<string, string>) };
              break;
            case 'about_description':
              merged.about_description = (setting.value as string) || merged.about_description;
              break;
            case 'about_description_2':
              merged.about_description_2 = (setting.value as string) || merged.about_description_2;
              break;
            case 'services':
              if (Array.isArray(setting.value) && setting.value.length > 0) {
                merged.services = setting.value as SiteSettings['services'];
              }
              break;
            case 'testimonials':
              if (Array.isArray(setting.value) && setting.value.length > 0) {
                merged.testimonials = setting.value as SiteSettings['testimonials'];
              }
              break;
            case 'faqs':
              if (Array.isArray(setting.value) && setting.value.length > 0) {
                merged.faqs = setting.value as SiteSettings['faqs'];
              }
              break;
            case 'clients_list':
              if (Array.isArray(setting.value) && setting.value.length > 0) {
                merged.clients_list = setting.value as SiteSettings['clients_list'];
              }
              break;
            case 'whatsapp_number':
              merged.whatsapp_number = (setting.value as string) || merged.whatsapp_number;
              break;
          }
        });
      }
      
      setSettings(merged);
    } catch (error) {
      console.warn('Using default settings (backend not available):', error);
      // Keep default settings - frontend works without backend
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SiteSettingsContext.Provider value={{ settings, loading, refetch: fetchSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
