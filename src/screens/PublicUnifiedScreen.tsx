import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

import LandingScreen from './LandingScreen';
import PublicTransparencyHub from './PublicTransparencyHub';
import AlumniContributionProgressScreen from './AlumniContributionProgressScreen';

export default function PublicUnifiedScreen({ onNavigate, darkMode, setDarkMode, userRole }: { onNavigate: (s: string, role?: string) => void, darkMode: boolean, setDarkMode: (d: boolean) => void, userRole?: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  const { t, language } = useLanguage();
  const isEn = language === 'EN';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-surface dark:bg-[#0F172A] flex flex-col">
      {/* Unified Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md shadow-sm border-b border-outline-variant dark:border-gray-800' : 'bg-transparent'}`}>
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20">LP</div>
            <span className={`font-bold text-lg ${scrolled ? 'text-on-surface dark:text-white' : 'text-on-surface dark:text-white'}`}>
              {isEn ? 'LPDP Transparency' : 'Transparansi LPDP'}
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            <button onClick={() => scrollToSection('home')} className={`text-sm font-medium transition hover:text-primary ${scrolled ? 'text-on-surface-variant dark:text-gray-300' : 'text-on-surface-variant dark:text-gray-300'}`}>{t('nav.home')}</button>
            <button onClick={() => scrollToSection('transparency-hub')} className={`text-sm font-medium transition hover:text-primary ${scrolled ? 'text-on-surface-variant dark:text-gray-300' : 'text-on-surface-variant dark:text-gray-300'}`}>{t('nav.publicTransparency')}</button>
            <button onClick={() => scrollToSection('alumni-progress')} className={`text-sm font-medium transition hover:text-primary ${scrolled ? 'text-on-surface-variant dark:text-gray-300' : 'text-on-surface-variant dark:text-gray-300'}`}>{isEn ? 'Progress & Live Feed' : 'Kemajuan & Umpan Langsung'}</button>
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <button onClick={() => setDarkMode(!darkMode)} className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant dark:text-gray-400 dark:hover:bg-gray-800 rounded-full transition">
              <span className="material-symbols-outlined text-[20px]">{darkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            
            {/* Mobile menu dropdown */}
            <div className="lg:hidden relative">
              <button onClick={() => document.getElementById('mobile-menu')?.classList.toggle('hidden')} className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant dark:text-gray-400 dark:hover:bg-gray-800 rounded-full transition">
                <span className="material-symbols-outlined">menu</span>
              </button>
              <div id="mobile-menu" className="hidden absolute top-12 right-0 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-outline-variant dark:border-gray-700 py-2 flex flex-col items-start z-50">
                <button onClick={() => { scrollToSection('home'); document.getElementById('mobile-menu')?.classList.add('hidden'); }} className="w-full text-center px-4 py-3 text-sm font-medium hover:bg-surface-variant dark:hover:bg-gray-700">{t('nav.home')}</button>
                <button onClick={() => { scrollToSection('transparency-hub'); document.getElementById('mobile-menu')?.classList.add('hidden'); }} className="w-full text-left px-4 py-3 text-sm font-medium hover:bg-surface-variant dark:hover:bg-gray-700">{t('nav.publicTransparency')}</button>
                <button onClick={() => { scrollToSection('alumni-progress'); document.getElementById('mobile-menu')?.classList.add('hidden'); }} className="w-full text-left px-4 py-3 text-sm font-medium hover:bg-surface-variant dark:hover:bg-gray-700">{isEn ? 'Progress & Live Feed' : 'Kemajuan & Umpan Langsung'}</button>
                <div className="w-full border-t border-outline-variant dark:border-gray-700 my-1 pb-1"></div>
                <div className="w-full px-2 sm:hidden"><LanguageSwitcher /></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full flex flex-col gap-12 pb-24">
        {/* Render the inner components without their full-screen wrappers */}
        <div id="home">
          <LandingScreen 
            onNavigate={(dest) => {
              if (dest === 'alumni-progress') scrollToSection('alumni-progress');
              else if (dest === 'history-dashboard') scrollToSection('alumni-progress');
              else if (dest === 'public-transparency-hub') scrollToSection('transparency-hub');
              else onNavigate(dest);
            }} 
            darkMode={darkMode} setDarkMode={setDarkMode} userRole={userRole} isSection={true} 
          />
        </div>
        
        <div id="transparency-hub" className="pt-20">
          <PublicTransparencyHub 
            onNavigate={(dest) => {
              if (dest === 'alumni-progress') scrollToSection('alumni-progress');
              else if (dest === 'history-dashboard') scrollToSection('alumni-progress');
              else onNavigate(dest);
            }} 
            isSection={true} 
          />
        </div>

        <div id="alumni-progress" className="pt-20">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 mb-4">
             <h2 className="text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-2">{isEn ? 'Unified Progress & Live Feed' : 'Kemajuan Terpadu & Umpan Langsung'}</h2>
             <div className="w-24 h-1 bg-primary mb-6"></div>
          </div>
          <AlumniContributionProgressScreen 
            onNavigate={(dest) => {
              if (dest === 'public-transparency-hub') scrollToSection('transparency-hub');
              else if (dest === 'landing') scrollToSection('home');
              else onNavigate(dest);
            }} 
            isSection={true} 
          />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-surface border-t border-outline-variant dark:bg-[#0F172A] dark:border-gray-800 py-12 px-4 md:px-8">
         <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded shadow-sm text-white flex items-center justify-center text-xs font-bold font-data-tabular">LP</div>
              <span className="font-bold text-sm text-on-surface dark:text-white">LPDP Transparency Center © 2025</span>
            </div>
            <div className="flex gap-6 text-sm text-on-surface-variant dark:text-gray-400">
               <button className="hover:text-primary dark:hover:text-white" onClick={() => onNavigate('data-ethics')}>Data Ethics & Privacy</button>
               <button className="hover:text-primary dark:hover:text-white">Terms of Use</button>
               <button className="hover:text-primary dark:hover:text-white">Help Center</button>
            </div>
         </div>
      </footer>
    </div>
  );
}
