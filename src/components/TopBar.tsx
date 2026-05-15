import React, { useEffect } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';

export default function TopBar({ 
  darkMode, 
  setDarkMode, 
  onOpenCommandPalette,
  onNavigate,
  currentScreen,
  userRole,
  onLogout,
  onToggleMobileMenu,
  isMobileMenuOpen
}: { 
  darkMode: boolean, 
  setDarkMode: (d: boolean) => void,
  onOpenCommandPalette: () => void,
  onNavigate: (s: string) => void,
  currentScreen: string,
  userRole: string | null,
  onLogout: () => void,
  onToggleMobileMenu: () => void,
  isMobileMenuOpen?: boolean
}) {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onOpenCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenCommandPalette]);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface dark:bg-[#0F172A] shadow-sm h-16 flex items-center border-b border-outline-variant dark:border-gray-800 transition-colors">
      <div className="flex justify-between items-center px-4 md:px-6 h-16 w-full max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant dark:hover:bg-gray-800 text-on-surface dark:text-white"
            onClick={onToggleMobileMenu}
          >
             <span className="material-symbols-outlined">menu</span>
          </button>
          <button onClick={() => onNavigate('landing')} className="font-headline-md text-[18px] md:text-headline-md font-bold text-primary dark:text-white flex items-center gap-2 hover:opacity-80 transition cursor-pointer">
            <span className="w-8 h-8 bg-primary rounded shadow-sm text-white flex items-center justify-center text-xs">LP</span>
            <span className="hidden xl:inline">LPDP TC</span>
          </button>
        </div>

        {/* Center Main Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <button 
            onClick={() => onNavigate('landing')} 
            className={`hover:text-primary transition ${currentScreen === 'landing' ? 'text-primary dark:text-blue-400 font-bold border-b-2 border-primary' : 'text-on-surface dark:text-gray-300'}`}
          >
            {t('nav.home')}
          </button>
          <button 
            onClick={() => onNavigate('public-transparency-hub')} 
            className={`hover:text-primary transition ${currentScreen === 'public-transparency-hub' ? 'text-primary dark:text-blue-400 font-bold border-b-2 border-primary' : 'text-on-surface dark:text-gray-300'}`}
          >
            {t('nav.publicTransparency')}
          </button>
          <button 
            onClick={() => onNavigate('contribution-impact-hub')} 
            className={`hover:text-primary transition ${currentScreen === 'contribution-impact-hub' ? 'text-primary dark:text-blue-400 font-bold border-b-2 border-primary' : 'text-on-surface dark:text-gray-300'}`}
          >
            {t('nav.contributionImpact')}
          </button>
          <button 
            onClick={() => onNavigate('research-collab-hub')} 
            className={`hover:text-primary transition ${currentScreen === 'research-collab-hub' ? 'text-primary dark:text-blue-400 font-bold border-b-2 border-primary' : 'text-on-surface dark:text-gray-300'}`}
          >
            {t('nav.researchCollab')}
          </button>
          <button 
            onClick={() => onNavigate('reports-help-hub')} 
            className={`hover:text-primary transition ${currentScreen === 'reports-help-hub' ? 'text-primary dark:text-blue-400 font-bold border-b-2 border-primary' : 'text-on-surface dark:text-gray-300'}`}
          >
            {t('nav.reportsHelp')}
          </button>
        </nav>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center h-10 px-3 md:px-4 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-full text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-white hover:border-primary dark:hover:border-gray-600 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px] sm:mr-2">search</span>
            <span className="text-sm hidden sm:inline mr-8">{t('nav.search')}</span>
            <div className="hidden sm:flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 text-[10px] bg-surface dark:bg-gray-700 border border-outline-variant dark:border-gray-600 rounded">Ctrl+K</kbd>
            </div>
          </button>

          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-variant dark:hover:bg-gray-800 text-on-surface-variant dark:text-gray-300 transition-colors"
            title="Toggle Dark Mode"
          >
            <span className="material-symbols-outlined text-[20px]">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          {userRole ? (
            <>
              <button 
                onClick={() => onNavigate('notifications')}
                className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-variant dark:hover:bg-gray-800 text-on-surface-variant dark:text-gray-300 transition-colors"
                title="Notifications"
              >
                <span className="material-symbols-outlined text-[20px]">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error"></span>
              </button>
              
              <div className="relative group">
                <button 
                  onClick={() => onNavigate(userRole === 'alumni' ? 'personal-impact' : 'dashboard')}
                  className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant dark:border-gray-700 focus:ring focus:ring-primary/20 bg-surface dark:bg-gray-800 flex items-center justify-center"
                >
                  <img src="https://i.pravatar.cc/100?img=5" alt="Profile" className="w-full h-full object-cover" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="px-4 py-3 border-b border-outline-variant dark:border-gray-800">
                     <p className="text-sm font-bold text-on-surface dark:text-white capitalize cursor-default">{userRole}</p>
                     <p className="text-xs text-on-surface-variant dark:text-gray-400 cursor-default">user@example.com</p>
                  </div>
                  <button onClick={() => onNavigate('settings')} className="w-full text-center px-4 py-2 hover:bg-surface-variant dark:hover:bg-gray-800 text-sm">{t('nav.settings')}</button>
                  <button onClick={onLogout} className="w-full text-left px-4 py-2 text-error hover:bg-error/10 text-sm font-medium">{t('nav.logout')}</button>
                </div>
              </div>
            </>
          ) : (
            <button onClick={() => onNavigate('landing')} className="px-5 py-2.5 bg-primary text-white rounded-full text-sm font-bold hover:bg-primary/90 transition shadow-sm hidden sm:block">
              {t('nav.exit')}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (!userRole || userRole === 'public') && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-surface dark:bg-[#0F172A] border-b border-outline-variant dark:border-gray-800 shadow-lg flex flex-col p-4 gap-2 animate-in slide-in-from-top-2 duration-200">
          <button 
            onClick={() => { onNavigate('landing'); onToggleMobileMenu(); }} 
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition ${currentScreen === 'landing' ? 'bg-primary/10 text-primary dark:bg-blue-500/10 dark:text-blue-400 font-bold' : 'text-on-surface dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-800'}`}
          >
            {t('nav.home')}
          </button>
          <button 
            onClick={() => { onNavigate('public-transparency-hub'); onToggleMobileMenu(); }} 
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition ${currentScreen === 'public-transparency-hub' ? 'bg-primary/10 text-primary dark:bg-blue-500/10 dark:text-blue-400 font-bold' : 'text-on-surface dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-800'}`}
          >
            {t('nav.publicTransparency')}
          </button>
          <button 
            onClick={() => { onNavigate('contribution-impact-hub'); onToggleMobileMenu(); }} 
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition ${currentScreen === 'contribution-impact-hub' ? 'bg-primary/10 text-primary dark:bg-blue-500/10 dark:text-blue-400 font-bold' : 'text-on-surface dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-800'}`}
          >
            {t('nav.contributionImpact')}
          </button>
          <button 
            onClick={() => { onNavigate('research-collab-hub'); onToggleMobileMenu(); }} 
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition ${currentScreen === 'research-collab-hub' ? 'bg-primary/10 text-primary dark:bg-blue-500/10 dark:text-blue-400 font-bold' : 'text-on-surface dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-800'}`}
          >
            {t('nav.researchCollab')}
          </button>
          <button 
            onClick={() => { onNavigate('reports-help-hub'); onToggleMobileMenu(); }} 
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition ${currentScreen === 'reports-help-hub' ? 'bg-primary/10 text-primary dark:bg-blue-500/10 dark:text-blue-400 font-bold' : 'text-on-surface dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-800'}`}
          >
            {t('nav.reportsHelp')}
          </button>
          {!userRole && (
            <button onClick={() => { onNavigate('landing'); onToggleMobileMenu(); }} className="mt-2 text-left px-4 py-3 bg-primary text-white font-bold rounded-xl shadow-sm text-sm hover:opacity-90 transition">
              {t('nav.exit')}
            </button>
          )}
          <div className="mt-4 pt-4 border-t border-outline-variant dark:border-gray-800 flex justify-between items-center sm:hidden">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
