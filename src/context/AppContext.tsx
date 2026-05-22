/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, TranslationDictionary } from '../translations';
import { BasketItem, InquiryItem, EstimateConfiguration, CostBreakdown } from '../types';

type Language = 'en' | 'tr';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  t: TranslationDictionary;
  selectedIotUseCase: string | null;
  setSelectedIotUseCase: (id: string | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  basket: BasketItem[];
  addToBasket: (item: Omit<BasketItem, 'quantity'>) => void;
  removeFromBasket: (itemId: string) => void;
  updateBasketQuantity: (itemId: string, quantity: number) => void;
  clearBasket: () => void;
  isBasketOpen: boolean;
  setBasketOpen: (open: boolean) => void;
  inquiries: InquiryItem[];
  addNewInquiry: (config: EstimateConfiguration & { cost: CostBreakdown; timeline: string }) => void;
  dismissInquiry: (id: string) => void;
  addBasketInquiry: (newInquiry: InquiryItem) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedIotUseCase, setSelectedIotUseCase] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [language, setLanguageState] = useState<Language>('en');
  const [theme, setThemeState] = useState<Theme>('light');
  const [basket, setBasket] = useState<BasketItem[]>([]);
  const [isBasketOpen, setBasketOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const [inquiries, setInquiries] = useState<InquiryItem[]>([
    {
      id: "RFP-9407",
      clientName: "Vertiv Systems Ltd",
      clientEmail: "bids@vertiv.com",
      projectType: "datacenter",
      scaleSqFt: 45000,
      specs: "1200 A - 277/480V • Backup N+1 Power",
      estimatedCost: 3520000,
      timeline: "14 Weeks Estimated",
      timestamp: "Today at 02:44 AM"
    },
    {
      id: "RFP-9118",
      clientName: "BMW Logistics Hub",
      clientEmail: "infra@bmw.ie",
      projectType: "renewable",
      scaleSqFt: 110000,
      specs: "400 A - 120/208V • Sustainable Microgrid",
      estimatedCost: 2189000,
      timeline: "11 Weeks Estimated",
      timestamp: "Yesterday"
    }
  ]);

  const addNewInquiry = (config: EstimateConfiguration & { cost: CostBreakdown; timeline: string }) => {
    const randomId = `RFP-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const lineFeedSpecs = `${config.amperage} A - ${config.voltage} ${
      [
        config.resilientPower ? '• UPS' : '',
        config.smartControls ? '• Smart' : '',
        config.greenEnergy ? '• Solar' : '',
        config.industrialMachinery ? '• Heavys' : '',
        config.networking ? '• Comm' : '',
      ].filter(Boolean).join(' ')
    }`;

    const newInquiry: InquiryItem = {
      id: randomId,
      clientName: "You (Staged)",
      clientEmail: "local.sandbox@x-elektrik.com",
      projectType: config.projectType,
      scaleSqFt: config.areaSqFt,
      specs: lineFeedSpecs,
      estimatedCost: config.cost.totalCost,
      timeline: config.timeline,
      timestamp: `Today at ${nowStr}`,
      hasUserConfig: true
    };

    setInquiries(prev => [newInquiry, ...prev]);
  };

  const dismissInquiry = (id: string) => {
    setInquiries(prev => prev.filter(item => item.id !== id));
  };

  const addBasketInquiry = (newInquiry: InquiryItem) => {
    setInquiries(prev => [newInquiry, ...prev]);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('x_elektrik_lang');
    if (savedLang === 'en' || savedLang === 'tr') {
      setLanguageState(savedLang);
    }
    const savedTheme = localStorage.getItem('x_elektrik_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setThemeState(savedTheme);
      const root = window.document.documentElement;
      if (savedTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
    const savedBasket = localStorage.getItem('x_elektrik_basket');
    if (savedBasket) {
      try {
        setBasket(JSON.parse(savedBasket));
      } catch (e) {
        console.error('Error parsing saved basket', e);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('x_elektrik_lang', language);
    }
  }, [language, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('x_elektrik_theme', theme);
      const root = window.document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('x_elektrik_basket', JSON.stringify(basket));
    }
  }, [basket, isHydrated]);

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'tr' : 'en'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addToBasket = (item: Omit<BasketItem, 'quantity'>) => {
    setBasket((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromBasket = (itemId: string) => {
    setBasket((prev) => prev.filter((i) => i.id !== itemId));
  };

  const updateBasketQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBasket(itemId);
      return;
    }
    setBasket((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)));
  };

  const clearBasket = () => {
    setBasket([]);
  };

  const t = translations[language];

  return (
    <AppContext.Provider
      value={{
        language,
        theme,
        toggleLanguage,
        setLanguage,
        toggleTheme,
        t,
        selectedIotUseCase,
        setSelectedIotUseCase,
        selectedCategory,
        setSelectedCategory,
        basket,
        addToBasket,
        removeFromBasket,
        updateBasketQuantity,
        clearBasket,
        isBasketOpen,
        setBasketOpen,
        inquiries,
        addNewInquiry,
        dismissInquiry,
        addBasketInquiry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
