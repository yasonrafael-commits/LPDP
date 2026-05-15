import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Sidebar({ 
  currentScreen, 
  onNavigate, 
  userRole, 
  isOpenMobile, 
  onCloseMobile 
}: { 
  currentScreen: string, 
  onNavigate: (s: string) => void, 
  userRole?: string | null,
  isOpenMobile?: boolean,
  onCloseMobile?: () => void
}) {
  const { t } = useLanguage();

  const awardeeMenus = [
    { id: 'dashboard', icon: 'dashboard', label: t('nav.overview') },
    { id: 'submit-service-update', icon: 'history_edu', label: t('nav.studyReport') },
    { id: 'notifications', icon: 'notifications', label: t('nav.notifications') },
  ];

  const cpbMenus = [
    { id: 'dashboard', icon: 'dashboard', label: t('nav.overview') },
    { id: 'cpb-transition', icon: 'transfer_within_a_station', label: t('nav.transitionStatus') },
    { id: 'notifications', icon: 'notifications', label: t('nav.notifications') },
  ];

  const alumniMenus = [
    { id: 'dashboard', icon: 'dashboard', label: t('nav.overview') },
    { id: 'submit-service-update', icon: 'description', label: t('nav.contributionReport') },
    { id: 'personal-impact', icon: 'account_circle', label: t('nav.myImpactView') },
  ];

  const partnerMenus = [
    { id: 'partner-dashboard', icon: 'dashboard', label: t('nav.overview') },
    { id: 'create-job', icon: 'work', label: t('nav.postOpportunity') },
    { id: 'talent-search', icon: 'search', label: t('nav.talentPool') },
    { id: 'applications', icon: 'group', label: t('nav.applications') },
  ];

  const adminMenus = [
    { id: 'dashboard', icon: 'dashboard', label: t('nav.overview') },
    { id: 'admin-service-verification', icon: 'verified_user', label: t('nav.userVerification') },
    { id: 'admin-records', icon: 'list_alt', label: t('nav.contributionRecords') },
    { id: 'public-value', icon: 'description', label: t('nav.publicReports') },
    { id: 'admin-audit-log', icon: 'history', label: t('nav.auditLog') },
    { id: 'admin-data-quality', icon: 'admin_panel_settings', label: t('nav.dataQuality') },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    if (onCloseMobile) onCloseMobile();
  };

  const getActiveMenus = () => {
    switch(userRole) {
      case 'awardee': return awardeeMenus;
      case 'cpb': return cpbMenus;
      case 'alumni': return alumniMenus;
      case 'partner': return partnerMenus;
      case 'admin': return adminMenus;
      default: return [];
    }
  };

  const activeMenus = getActiveMenus();

  return (
    <>
      {/* Mobile scrim overlay */}
      {isOpenMobile && (
         <div 
           className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
           onClick={onCloseMobile}
         />
      )}

      {/* Sidebar Container */}
      <aside className={`h-[calc(100vh-64px)] w-64 fixed left-0 top-16 flex-col py-6 bg-surface-container-low border-r border-outline-variant z-40 dark:bg-[#111827] dark:border-gray-800 transition-transform duration-300 ${isOpenMobile ? 'flex translate-x-0' : 'hidden lg:flex lg:translate-x-0 -translate-x-full'}`}>
        <div className="px-6 mb-6">
          <div className="flex items-center justify-between gap-3">
             <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-lg flex items-center justify-center font-bold shadow-sm ring-1 ring-primary/20">LP</div>
              <div>
                <p className="font-data-label text-[14px] font-bold text-on-surface dark:text-white leading-tight">Transparency Center</p>
                <p className="text-[12px] text-primary dark:text-[#EAB308] capitalize font-medium">{userRole ? `${userRole} Portal` : 'Public Portal'}</p>
              </div>
             </div>
             {isOpenMobile && (
                <button onClick={onCloseMobile} className="lg:hidden text-on-surface-variant hover:text-on-surface">
                  <span className="material-symbols-outlined">close</span>
                </button>
             )}
          </div>
          <div className="mt-4 lg:hidden">
            <LanguageSwitcher />
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 space-y-1 pb-8 custom-scrollbar">
          
          {userRole && (
            <div className="mb-6">
              <p className="px-4 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/70 dark:text-gray-500 mb-2">My Workspace</p>
              
              {activeMenus.map(menu => (
                 <button
                   key={menu.id}
                   onClick={() => handleNavClick(menu.id)}
                   className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all text-sm group mt-1 ${currentScreen === menu.id ? 'bg-primary/10 text-primary font-bold dark:bg-blue-500/10 dark:text-blue-400 ring-1 ring-primary/20' : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200'}`}
                 >
                   <span className={`material-symbols-outlined text-[20px] transition-transform ${currentScreen === menu.id ? 'scale-110' : 'group-hover:scale-110'}`}>{menu.icon}</span>
                   <span className="whitespace-nowrap">{menu.label}</span>
                 </button>
              ))}
            </div>
          )}

        </nav>
        <div className="px-6 mt-auto">
          <button className="w-full bg-primary/5 text-primary dark:bg-blue-900/20 dark:text-blue-400 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/10 transition-colors border border-primary/20">
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>{t('nav.annualReport')}</span>
          </button>
          <div className="mt-4 flex flex-col gap-1 border-t border-outline-variant dark:border-gray-800 pt-4">
            <button 
              onClick={() => handleNavClick('settings')} 
              className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-surface-variant dark:hover:bg-gray-800 rounded-lg transition-all text-sm ${currentScreen === 'settings' ? 'text-primary font-bold bg-surface-variant dark:bg-gray-800 dark:text-[#EAB308]' : 'text-on-surface-variant dark:text-gray-400'}`}
            >
              <span className="material-symbols-outlined text-[20px]">settings</span>
              <span>{t('nav.settings')}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
