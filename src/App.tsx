import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import LandingScreen from './screens/LandingScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import RegionalMapScreen from './screens/RegionalMapScreen';
import ResearchImpactScreen from './screens/ResearchImpactScreen';
import PublicValueReportScreen from './screens/PublicValueReportScreen';
import ContributionDataExplorerScreen from './screens/ContributionDataExplorerScreen';
import PublicUnifiedScreen from './screens/PublicUnifiedScreen';
import ResearchExplorerScreen from './screens/ResearchExplorerScreen';
import ResearchDetailScreen from './screens/ResearchDetailScreen';
import CollaborationHubScreen from './screens/CollaborationHubScreen';
import ImpactArchiveScreen from './screens/ImpactArchiveScreen';
import SettingsScreen from './screens/SettingsScreen';
import ComparisonScreen from './screens/ComparisonScreen';
import PersonalImpactScreen from './screens/PersonalImpactScreen';
import NotificationScreen from './screens/NotificationScreen';
import ResearchIntegrationScreen from './screens/ResearchIntegrationScreen';
import AdminDataQualityScreen from './screens/AdminDataQualityScreen';
import ServiceOverviewScreen from './screens/ServiceOverviewScreen';
import CpbTransitionTrackerScreen from './screens/CpbTransitionTrackerScreen';
import OverseasPermissionScreen from './screens/OverseasPermissionScreen';
import ComplianceContextScreen from './screens/ComplianceContextScreen';
import DataEthicsScreen from './screens/DataEthicsScreen';
import AdminServiceVerificationScreen from './screens/AdminServiceVerificationScreen';
import SubmitServiceUpdateScreen from './screens/SubmitServiceUpdateScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import AdminPolicyRuleManagerScreen from './screens/AdminPolicyRuleManagerScreen';
import AdminAuditLogScreen from './screens/AdminAuditLogScreen';
import SubmitImpactStoryScreen from './screens/SubmitImpactStoryScreen';
import CommandPalette from './components/CommandPalette';
import HelpCenterScreen from './screens/HelpCenterScreen';
import DataMethodologyScreen from './screens/DataMethodologyScreen';
import MfaScreen from './screens/MfaScreen';

import ActivateAccountScreen from './screens/ActivateAccountScreen';
import PartnerDashboardScreen from './screens/PartnerDashboardScreen';
import AlumniContributionProgressScreen from './screens/AlumniContributionProgressScreen';

type UserRole = 'public' | 'awardee' | 'cpb' | 'alumni' | 'admin' | 'partner' | null;

import PublicTransparencyHub from './screens/PublicTransparencyHub';
import ContributionImpactHub from './screens/ContributionImpactHub';
import ResearchCollaborationHub from './screens/ResearchCollaborationHub';
import ReportsHelpHub from './screens/ReportsHelpHub';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [darkMode, setDarkMode] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMfaVerified, setIsMfaVerified] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleNavigate = (screen: string, role?: UserRole) => {
    setIsLoading(true);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
    if (role !== undefined) {
      setUserRole(role);
      if (role === 'public' || role === null) {
        setIsMfaVerified(true);
      } else {
        // Automatically verify MFA for demo mode to skip the verification screen
        setIsMfaVerified(true);
      }
    }
    
    // Simulate network delay for heavy screens
    const isHeavyScreen = ['dashboard', 'explorer', 'regional-map', 'research', 'public-value', 'personal-impact', 'history-dashboard', 'research-explorer', 'collaboration-hub', 'impact-archive'].includes(screen);
    const delay = isHeavyScreen ? 600 : 300;
    
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsLoading(false);
    }, delay);
  };

  const requiresMfa = userRole && userRole !== 'public' && !isMfaVerified && !currentScreen.startsWith('login') && currentScreen !== 'landing';
  const isFullScreen = currentScreen === 'landing' || currentScreen.startsWith('login') || requiresMfa;
  const isPublicHub = ['public-transparency-hub', 'contribution-impact-hub', 'research-collab-hub', 'reports-help-hub'].includes(currentScreen);
  const showSidebar = !isFullScreen && userRole && userRole !== 'public';

  return (
    <LanguageProvider>
      <div className={`text-center bg-surface text-on-surface min-h-screen flex flex-col font-body-md transition-colors ${darkMode ? 'dark' : ''}`}>
        {!isFullScreen && (
          <TopBar 
            darkMode={darkMode} 
            setDarkMode={setDarkMode} 
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onNavigate={handleNavigate}
            currentScreen={currentScreen}
            userRole={userRole}
            onLogout={() => handleNavigate('landing', null)}
            onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            isMobileMenuOpen={isMobileMenuOpen}
          />
        )}
      <div className={`flex flex-1 ${!isFullScreen ? 'pt-16' : ''}`}>
        {showSidebar && (
          <Sidebar 
            currentScreen={currentScreen} 
            onNavigate={handleNavigate} 
            userRole={userRole} 
            isOpenMobile={isMobileMenuOpen}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
          />
        )}
        <main className={`flex-1 transition-all min-w-0 ${showSidebar ? 'lg:pl-64' : ''}`}>
          {isLoading && !isFullScreen ? (
            <div className="w-full h-full p-4 md:p-8 flex flex-col gap-6 animate-in fade-in duration-300">
              <div className="flex items-center gap-4 animate-pulse">
                <div className="w-12 h-12 bg-surface-variant dark:bg-gray-800 rounded-full"></div>
                <div className="flex flex-col gap-2">
                  <div className="h-6 w-48 bg-surface-variant dark:bg-gray-800 rounded"></div>
                  <div className="h-4 w-32 bg-surface-variant dark:bg-gray-800 rounded"></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
                 <div className="h-32 bg-surface-variant dark:bg-gray-800 rounded-2xl"></div>
                 <div className="h-32 bg-surface-variant dark:bg-gray-800 rounded-2xl"></div>
                 <div className="h-32 bg-surface-variant dark:bg-gray-800 rounded-2xl"></div>
                 <div className="h-32 bg-surface-variant dark:bg-gray-800 rounded-2xl"></div>
              </div>
              <div className="flex gap-4 animate-pulse h-full min-h-[400px]">
                <div className="flex-[2] bg-surface-variant dark:bg-gray-800 rounded-2xl"></div>
                <div className="flex-1 bg-surface-variant dark:bg-gray-800 rounded-2xl hidden lg:block"></div>
              </div>
            </div>
          ) : requiresMfa ? (
            <MfaScreen role={userRole!} onVerified={() => setIsMfaVerified(true)} />
          ) : (
            <div className="animate-in fade-in duration-300">
              {currentScreen === 'reports-help-hub' && <ReportsHelpHub />}
              {currentScreen === 'landing' && <PublicUnifiedScreen onNavigate={handleNavigate} darkMode={darkMode} setDarkMode={setDarkMode} userRole={userRole} />}
              {currentScreen === 'login-awardee' && <LoginScreen role="awardee" onNavigate={handleNavigate} />}
              {currentScreen === 'login-cpb' && <LoginScreen role="cpb" onNavigate={handleNavigate} />}
              {currentScreen === 'login-alumni' && <LoginScreen role="alumni" onNavigate={handleNavigate} />}
              {currentScreen === 'login-partner' && <LoginScreen role="partner" onNavigate={handleNavigate} />}
              {currentScreen === 'activate-account' && <ActivateAccountScreen onNavigate={handleNavigate} />}

              {/* Public Hubs */}
              {currentScreen === 'public-transparency-hub' && <PublicTransparencyHub onNavigate={handleNavigate} />}
              {currentScreen === 'contribution-impact-hub' && <ContributionImpactHub onNavigate={handleNavigate} />}
              {currentScreen === 'research-collab-hub' && <ResearchCollaborationHub onNavigate={handleNavigate} />}

              {/* Private / Old screens */}
              {currentScreen === 'partner-dashboard' && <PartnerDashboardScreen />}
              
              {currentScreen === 'dashboard' && <DashboardScreen onNavigate={handleNavigate} userRole={userRole} />}
              {currentScreen === 'alumni-progress' && <AlumniContributionProgressScreen onNavigate={handleNavigate} />}
              {currentScreen === 'regional-map' && <RegionalMapScreen />}
              {currentScreen === 'research' && <ResearchImpactScreen />}
              {currentScreen === 'public-value' && <PublicValueReportScreen />}
              {currentScreen === 'explorer' && <ContributionDataExplorerScreen onNavigate={handleNavigate} />}
              {currentScreen === 'research-explorer' && <ResearchExplorerScreen onNavigate={handleNavigate} />}
              {currentScreen.startsWith('thesis-detail') && <ResearchDetailScreen onNavigate={handleNavigate} />}
              {currentScreen === 'collaboration-hub' && <CollaborationHubScreen onNavigate={handleNavigate} />}
              {currentScreen === 'impact-archive' && <ImpactArchiveScreen onNavigate={handleNavigate} />}
              {currentScreen === 'settings' && <SettingsScreen />}
              {currentScreen === 'comparison' && <ComparisonScreen />}
              {currentScreen === 'personal-impact' && <PersonalImpactScreen onNavigate={handleNavigate} />}
              {currentScreen === 'notifications' && <NotificationScreen />}
              {currentScreen === 'research-integration' && <ResearchIntegrationScreen />}
              {currentScreen === 'admin-data-quality' && <AdminDataQualityScreen />}
              {currentScreen === 'service-overview' && <ServiceOverviewScreen />}
              {currentScreen === 'cpb-transition' && <CpbTransitionTrackerScreen />}
              {currentScreen === 'overseas-permission' && <OverseasPermissionScreen />}
              {currentScreen === 'compliance-context' && <ComplianceContextScreen />}
              {currentScreen === 'data-ethics' && <DataEthicsScreen />}
              {currentScreen === 'help-center' && <HelpCenterScreen />}
              {currentScreen === 'data-methodology' && <DataMethodologyScreen />}
              {currentScreen === 'admin-service-verification' && <AdminServiceVerificationScreen />}
              {currentScreen === 'admin-policy-manager' && <AdminPolicyRuleManagerScreen />}
              {currentScreen === 'admin-audit-log' && <AdminAuditLogScreen />}
              {currentScreen === 'submit-service-update' && <SubmitServiceUpdateScreen userRole={userRole} onNavigate={handleNavigate} />}
              {currentScreen === 'submit-impact-story' && <SubmitImpactStoryScreen />}
              {currentScreen.startsWith('service-detail') && <ServiceDetailScreen onNavigate={handleNavigate} />}
            </div>
          )}
        </main>
      </div>
      {isCommandPaletteOpen && (
          <CommandPalette onClose={() => setIsCommandPaletteOpen(false)} onNavigate={handleNavigate} />
        )}
      </div>
    </LanguageProvider>
  );
}
