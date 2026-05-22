'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  ShieldCheck, 
  MapPin,
  Sun,
  Moon,
  Globe2,
  ChevronDown,
  ShoppingCart
} from 'lucide-react';

import Logo from '../components/Logo';
import BasketDrawer from '../components/BasketDrawer';
import { useApp } from '../context/AppContext';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { 
    t, 
    theme, 
    language, 
    toggleTheme, 
    toggleLanguage, 
    setSelectedIotUseCase, 
    setSelectedCategory, 
    basket, 
    isBasketOpen, 
    setBasketOpen,
    addBasketInquiry
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileIotSubmenuOpen, setMobileIotSubmenuOpen] = useState(false);
  const [mobileProductsSubmenuOpen, setMobileProductsSubmenuOpen] = useState(false);
  const [desktopIotSubmenuOpen, setDesktopIotSubmenuOpen] = useState(false);
  const [desktopProductsSubmenuOpen, setDesktopProductsSubmenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (pathOrHash: string) => {
    const route = pathOrHash.replace(/^#\//, '').replace(/^\//, ''); // e.g. "services"
    const cleanPath = route === 'home' || route === '' ? '/' : `/${route}`;
    router.push(cleanPath);
    setMobileMenuOpen(false);
  };

  const isLinkActive = (hash: string) => {
    const route = hash.replace(/^#\//, '').replace(/^\//, '');
    const cleanPath = route === 'home' || route === '' ? '/' : `/${route}`;
    return pathname === cleanPath;
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#0b101d] text-gray-800 dark:text-gray-100 font-sans antialiased selection:bg-[#0012FF]/10 selection:text-[#0012FF] flex flex-col justify-between transition-colors duration-200">
      
      {/* DESKTOP PERSISTENT LEFT SIDEBAR */}
      <aside className="hidden xl:flex fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-[#0c1322] border-r border-gray-150 dark:border-white/10 flex-col justify-between p-6 z-30 overflow-y-auto">
        <div className="space-y-6">
          <div className="pb-4 border-b border-gray-150 dark:border-white/5 flex items-center justify-between">
            <button 
              onClick={() => navigateTo('/')} 
              className="flex-shrink-0 transition-opacity hover:opacity-90 cursor-pointer bg-transparent border-none p-0 block no-underline text-left"
            >
              <Logo size="md" lightBackground={theme === 'light'} />
            </button>
          </div>
          
          <nav className="flex flex-col gap-1 text-[11px] font-sans font-bold tracking-wider uppercase">
            <button 
              onClick={() => navigateTo('/')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.vision}
            </button>
            <button 
              onClick={() => navigateTo('/services')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/services') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.services}
            </button>
            
            {/* Products Dropdown Accordion */}
            <div>
              <button 
                onClick={() => {
                  setDesktopProductsSubmenuOpen(!desktopProductsSubmenuOpen);
                  setSelectedCategory(null);
                  navigateTo('/products');
                }} 
                className={`w-full flex items-center justify-between transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline ${
                  isLinkActive('/products') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>{t.nav.products}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${desktopProductsSubmenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {desktopProductsSubmenuOpen && (
                <div className="pl-4 pr-1 mt-1 space-y-0.5 border-l border-gray-150 dark:border-white/10 flex flex-col">
                  <button 
                    onClick={() => {
                      setSelectedCategory(null);
                      navigateTo('/products');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    🚀 {language === 'tr' ? '1. Tüm Sistemler' : '1. All Systems'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedCategory('industrial');
                      navigateTo('/products');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    🏭 {language === 'tr' ? '2. Ağır Sanayi' : '2. Heavy Industrial'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedCategory('renewable');
                      navigateTo('/products');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    ☀️ {language === 'tr' ? '3. Yenilenebilir' : '3. Renewable'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedCategory('datacenter');
                      navigateTo('/products');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    💾 {language === 'tr' ? '4. Kritik Veri Deposu' : '4. Critical Backup'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedCategory('commercial');
                      navigateTo('/products');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    🏢 {language === 'tr' ? '5. Akıllı Bina (BMS)' : '5. Smart BMS Panel'}
                  </button>
                </div>
              )}
            </div>

            {/* IoT Dropdown Accordion */}
            <div>
              <button 
                onClick={() => {
                  setDesktopIotSubmenuOpen(!desktopIotSubmenuOpen);
                  navigateTo('/iot');
                }} 
                className={`w-full flex items-center justify-between transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline ${
                  isLinkActive('/iot') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>{t.nav.iot}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${desktopIotSubmenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {desktopIotSubmenuOpen && (
                <div className="pl-4 pr-1 mt-1 space-y-0.5 border-l border-gray-150 dark:border-white/10 flex flex-col">
                  <button 
                    onClick={() => {
                      setSelectedIotUseCase('thermal');
                      navigateTo('/iot');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    ❄️ {language === 'tr' ? '1. Öngörülü Soğutma' : '1. Predictive Cooling'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedIotUseCase('peak-shaving');
                      navigateTo('/iot');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    🔋 {language === 'tr' ? '2. Tepe Tıraşlama' : '2. Peak Shaving'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedIotUseCase('var-control');
                      navigateTo('/iot');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    ⚡ {language === 'tr' ? '3. Reaktif Güç Kontrolü' : '3. CAP-Correction'}
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedIotUseCase('islanding');
                      navigateTo('/iot');
                    }}
                    className="w-full text-left p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition border-0 bg-transparent cursor-pointer text-[10px] font-mono font-medium text-gray-500 dark:text-gray-400 hover:text-[#0012FF] dark:hover:text-cyan-300 uppercase no-underline block"
                  >
                    🛡️ {language === 'tr' ? '4. Şebeke İzolasyonu' : '4. Islanding Isolation'}
                  </button>
                </div>
              )}
            </div>

            <button 
              onClick={() => navigateTo('/estimator')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/estimator') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.estimator}
            </button>
            <button 
              onClick={() => navigateTo('/portfolio')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/portfolio') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.works}
            </button>
            <button 
              onClick={() => navigateTo('/blog')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/blog') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.blog}
            </button>
            <button 
              onClick={() => navigateTo('/about')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/about') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.about}
            </button>
            <button 
              onClick={() => navigateTo('/careers')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/careers') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.careers}
            </button>
            <button 
              onClick={() => navigateTo('/downloads')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/downloads') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.downloads}
            </button>
            <button 
              onClick={() => navigateTo('/contact')} 
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl no-underline block ${
                isLinkActive('/contact') ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-extrabold' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.nav.contact}
            </button>

            <button 
              onClick={() => setBasketOpen(true)}
              className={`w-full text-left transition-colors cursor-pointer bg-transparent border-none px-4 py-2.5 rounded-xl flex items-center justify-between ${
                basket.length > 0 
                  ? 'text-[#0012FF] dark:text-cyan-400 bg-[#0012FF]/5 dark:bg-cyan-400/5 font-bold border border-dashed border-[#0012FF]/30 dark:border-cyan-400/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5 font-bold">
                <ShoppingCart className="h-3.5 w-3.5" />
                <span>{language === 'tr' ? 'Teklif Sepetiniz' : 'Order Basket'}</span>
              </span>
              {basket.length > 0 && (
                <span className="bg-[#0012FF] dark:bg-cyan-400 text-white dark:text-slate-950 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold leading-none animate-pulse">
                  {basket.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Desktop Sidebar Utilities */}
        <div className="space-y-4 pt-4 border-t border-gray-150 dark:border-white/5">
          <div className="flex items-center justify-between gap-2">
            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              title="Switch Language"
              className="p-2 sm:px-3 sm:py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-300 transition flex items-center gap-1.5 cursor-pointer border-0 bg-transparent text-xs font-mono font-bold uppercase"
            >
              <Globe2 className="h-4 w-4" />
              <span>{language === 'en' ? 'EN' : 'TR'}</span>
            </button>

            {/* Theme Trigger */}
            <button
              onClick={toggleTheme}
              title="Toggle Theme Mode"
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-300 transition cursor-pointer border-0 bg-transparent"
            >
              {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5 text-amber-400" />}
            </button>
          </div>

          <button
            onClick={() => navigateTo('/estimator')}
            className="w-full flex items-center justify-center py-2.5 px-4 rounded-xl border border-gray-200 dark:border-white/10 hover:border-[#0012FF] dark:hover:border-cyan-400 text-[10px] font-bold uppercase hover:bg-[#0012FF]/5 text-gray-800 dark:text-gray-200 transition-all gap-1 cursor-pointer bg-white dark:bg-slate-900 no-underline"
          >
            <span>{t.nav.actionBtn}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>

      {/* HEADER SECTION */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 xl:hidden ${
        isScrolled 
          ? 'bg-white/95 dark:bg-[#0c1322]/95 backdrop-blur-md shadow-md border-b border-gray-150 dark:border-white/10 py-3' 
          : 'bg-white/80 dark:bg-[#0c1322]/80 backdrop-blur-xs py-4 border-b border-gray-100 dark:border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button 
            onClick={() => navigateTo('/')} 
            className="flex-shrink-0 transition-opacity hover:opacity-90 cursor-pointer bg-transparent border-none p-0 no-underline block"
          >
            <Logo size="md" lightBackground={theme === 'light'} />
          </button>

          <div className="flex items-center gap-2">
            {/* Quick mini-basket drawer action */}
            <button
              onClick={() => setBasketOpen(true)}
              title="Open Order Basket"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-gray-300 transition cursor-pointer border-0 bg-transparent relative flex items-center justify-center"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              {basket.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0012FF] dark:bg-cyan-400 text-white dark:text-slate-950 h-4 w-4 rounded-full text-[8px] font-mono font-bold flex items-center justify-center leading-none animate-pulse">
                  {basket.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Standard Estimator link */}
            <button
              onClick={() => navigateTo('/estimator')}
              className="hidden lg:flex py-2 px-4 rounded-full border border-gray-200 dark:border-white/10 hover:border-[#0012FF] dark:hover:border-cyan-400 text-xs font-bold uppercase hover:bg-[#0012FF]/5 text-gray-800 dark:text-gray-200 transition-all items-center gap-1 cursor-pointer bg-white dark:bg-slate-900"
            >
              <span>{t.nav.actionBtn}</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>

            {/* Mobile hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white focus:outline bg-transparent border-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden border-b border-gray-100 dark:border-white/10 bg-white dark:bg-[#0c1322]"
            >
              <nav className="flex flex-col gap-4 px-6 py-5 font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide text-xs">
                <button 
                  onClick={() => { navigateTo('/'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.vision}
                </button>
                <button 
                  onClick={() => { navigateTo('/services'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/services') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.services}
                </button>
                <div className="flex flex-col gap-1 text-left">
                  <button 
                    onClick={() => {
                      setMobileProductsSubmenuOpen(!mobileProductsSubmenuOpen);
                    }} 
                    className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer flex items-center justify-between no-underline block ${
                      isLinkActive('/products') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                    }`}
                  >
                    <span>{t.nav.products}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileProductsSubmenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {mobileProductsSubmenuOpen && (
                    <div className="pl-4 mt-2 mb-1 border-l border-gray-150 dark:border-white/10 flex flex-col gap-2.5 py-1 text-[11px] normal-case tracking-normal text-left">
                      <button 
                        onClick={() => {
                          setSelectedCategory(null);
                          navigateTo('/products');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.2 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block"
                      >
                        🚀 {language === 'tr' ? '1. Tüm Sistemler' : '1. All Systems'}
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedCategory('industrial');
                          navigateTo('/products');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.2 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block"
                      >
                        🏭 {language === 'tr' ? '2. Ağır Sanayi' : '2. Heavy Industrial'}
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedCategory('renewable');
                          navigateTo('/products');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.2 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block"
                      >
                        ☀️ {language === 'tr' ? '3. Yenilenebilir' : '3. Renewable'}
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedCategory('datacenter');
                          navigateTo('/products');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.2 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block"
                      >
                        💾 {language === 'tr' ? '4. Kritik Depolama' : '4. Critical Backup'}
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedCategory('commercial');
                          navigateTo('/products');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.2 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block"
                      >
                        🏢 {language === 'tr' ? '5. Akıllı Bina (BMS)' : '5. Smart BMS Panel'}
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1 text-left">
                  <button 
                    onClick={() => {
                      setMobileIotSubmenuOpen(!mobileIotSubmenuOpen);
                    }} 
                    className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer flex items-center justify-between no-underline block ${
                      isLinkActive('/iot') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                    }`}
                  >
                    <span>{t.nav.iot}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileIotSubmenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {mobileIotSubmenuOpen && (
                    <div className="pl-4 mt-2 mb-1 border-l border-gray-150 dark:border-white/10 flex flex-col gap-2.5 py-1 text-[11px] normal-case tracking-normal text-left">
                      <button 
                        onClick={() => {
                          setSelectedIotUseCase('thermal');
                          navigateTo('/iot');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.5 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block animate-none"
                      >
                        ⚡ 1. Predictive Cooling Sweep
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedIotUseCase('peak-shaving');
                          navigateTo('/iot');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.5 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block animate-none"
                      >
                        ⚡ 2. Renewable Peak-Shaving BESS
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedIotUseCase('var-control');
                          navigateTo('/iot');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.5 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block animate-none"
                      >
                        ⚡ 3. CAP-Correction Sync
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedIotUseCase('islanding');
                          navigateTo('/iot');
                          setMobileMenuOpen(false);
                        }}
                        className="text-left bg-transparent border-none py-1.5 font-medium text-gray-600 dark:text-gray-300 hover:text-[#0012FF] dark:hover:text-cyan-300 cursor-pointer no-underline block animate-none"
                      >
                        ⚡ 4. Islanding Breaker Isolation
                      </button>
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => { navigateTo('/estimator'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/estimator') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.estimator}
                </button>
                <button 
                  onClick={() => { navigateTo('/portfolio'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/portfolio') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.works}
                </button>
                <button 
                  onClick={() => { navigateTo('/blog'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/blog') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.blog}
                </button>
                <button 
                  onClick={() => { navigateTo('/about'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/about') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.about}
                </button>
                <button 
                  onClick={() => { navigateTo('/careers'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/careers') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.careers}
                </button>
                <button 
                  onClick={() => { navigateTo('/downloads'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/downloads') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.downloads}
                </button>
                <button 
                  onClick={() => { navigateTo('/contact'); setMobileMenuOpen(false); }} 
                  className={`text-left hover:text-[#0012FF] bg-transparent border-none py-1 cursor-pointer no-underline block ${
                    isLinkActive('/contact') ? 'text-[#0012FF] dark:text-cyan-400 font-bold' : ''
                  }`}
                >
                  {t.nav.contact}
                </button>
                
                <hr className="border-gray-100 dark:border-white/5 my-1" />
                
                <button
                  onClick={() => { navigateTo('/estimator'); setMobileMenuOpen(false); }}
                  className="py-3 px-4 rounded-xl bg-gray-900 dark:bg-cyan-400 dark:text-slate-950 text-white text-center font-bold hover:bg-gray-800 transition uppercase text-xs cursor-pointer border-0 no-underline block w-full"
                >
                  {t.nav.actionBtn}
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* DETACHED MAIN TRANSITIONAL CONTENT LAYER */}
      <main className="flex-grow pt-24 sm:pt-28 xl:pt-12 xl:pl-72 pb-12 w-full">
        {children}
      </main>

      {/* FOOTER SECTION */}
      <footer className="xl:pl-72 bg-gray-950 text-gray-400 py-16 border-t border-gray-900 relative">
        <div className="absolute inset-x-0 top-0 h-[100px] bg-gradient-to-b from-gray-55/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10 text-left w-full">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 border-b border-white/5 pb-12">
            
            {/* Col 1: Logo & Brief */}
            <div className="md:col-span-5 space-y-4">
              <button 
                onClick={() => navigateTo('/')} 
                className="transition-opacity hover:opacity-90 bg-transparent border-none p-0 block cursor-pointer"
              >
                <Logo size="md" lightBackground={false} />
              </button>
              <p className="text-xs leading-relaxed max-w-sm text-gray-400">
                {t.footer.brief}
              </p>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.footer.address}</span>
              </div>
            </div>

            {/* Col 2: Capabilities links */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-[10px] font-mono tracking-wider text-white uppercase font-bold">{t.footer.solutionsTitle}</span>
              <ul className="space-y-2 text-xs p-0 m-0 list-none">
                <li><button onClick={() => navigateTo('/services')} className="hover:text-white transition-colors bg-transparent border-none p-0 text-left cursor-pointer">{t.services.commTitle}</button></li>
                <li><button onClick={() => navigateTo('/services')} className="hover:text-white transition-colors bg-transparent border-none p-0 text-left cursor-pointer">{t.services.indTitle}</button></li>
                <li><button onClick={() => navigateTo('/services')} className="hover:text-white transition-colors text-cyan-400 bg-transparent border-none p-0 text-left cursor-pointer font-bold">{t.services.datacenterTitle}</button></li>
                <li><button onClick={() => navigateTo('/services')} className="hover:text-white transition-colors bg-transparent border-none p-0 text-left cursor-pointer">{t.services.renewTitle}</button></li>
              </ul>
            </div>

            {/* Col 3: Resources & Standards */}
            <div className="md:col-span-4 space-y-3">
              <span className="text-[10px] font-mono tracking-wider text-white uppercase font-bold">{t.footer.corporateTitle}</span>
              <p className="text-xs leading-relaxed max-w-xs text-gray-500">
                {t.footer.corporateText}
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-white text-xs bg-white/5 border border-white/10 px-3.5 py-2 rounded-lg">
                <ShieldCheck className="h-4 w-4 text-[#00FF00]" />
                <strong>+353 1 902 4499</strong>
              </span>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
            <div>
              <span>{t.footer.rights}</span>
              <span className="mx-2">•</span>
              <button onClick={() => navigateTo('/')} className="hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer">{t.footer.privacy}</button>
              <span className="mx-2">•</span>
              <button onClick={() => navigateTo('/estimator')} className="hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer">{t.footer.terms}</button>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-[10px]">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>{t.footer.accreditation}</span>
              </span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Order Basket Dynamic FAB */}
      <AnimatePresence>
        {basket.length > 0 && !isBasketOpen && (
          <motion.button
            key="basket-fab"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            onClick={() => setBasketOpen(true)}
            className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#0012FF] dark:bg-cyan-400 text-white dark:text-slate-950 shadow-2xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform duration-200 border-0 cursor-pointer"
            id="order-basket-fab"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider font-mono hidden sm:inline">
              {language === 'tr' ? 'Sepeti İncele' : 'Review Basket'}
            </span>
            <span className="bg-white dark:bg-slate-900 text-[#0012FF] dark:text-cyan-400 h-5 w-5 rounded-full text-[10px] font-mono font-extrabold flex items-center justify-center leading-none shadow-inner">
              {basket.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Slide-out checkout Drawer */}
      <BasketDrawer onAddInquiry={addBasketInquiry} />

    </div>
  );
}
