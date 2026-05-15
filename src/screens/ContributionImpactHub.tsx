import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import AlumniContributionProgressScreen from './AlumniContributionProgressScreen';
import PublicValueScreen from './PublicValueScreen';

import CareerPlacementScreen from './CareerPlacementScreen';
import PanaDashboardScreen from './PanaDashboardScreen';

export default function ContributionImpactHub({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'public-value' | 'stories' | 'mentoring' | 'career' | 'pana'>('overview');

  const tabs = [
    { id: 'overview', label: isEn ? 'Overview' : 'Ringkasan' },
    { id: 'progress', label: isEn ? 'Alumni & Awardee Progress' : 'Progres Alumni & Awardee' },
    { id: 'career', label: isEn ? 'Career & Placement' : 'Pusat Karier' },
    { id: 'pana', label: isEn ? 'Alumni Service & PANA' : 'Pengabdian Alumni' },
    { id: 'public-value', label: isEn ? 'Public Value' : 'Nilai Publik' },
    { id: 'stories', label: isEn ? 'Impact Stories' : 'Cerita Dampak' },
    { id: 'mentoring', label: isEn ? 'Mentoring' : 'Mentoring' },
  ] as const;

  return (
    <div className="w-full min-h-[calc(100vh-64px)] bg-background dark:bg-[#0F172A] pt-4 md:pt-8 pb-12 px-4 md:px-8">
      <div className="max-w-[1440px] mx-auto space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-on-surface dark:text-white">
            {isEn ? 'Contribution & Impact' : 'Kontribusi & Dampak'}
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 mt-2">
            {isEn ? 'Track the progress, service contribution, and real-world impact stories of LPDP awardees and alumni.' : 'Pantau progres, kontribusi pengabdian, dan cerita dampak nyata dari awardee dan alumni LPDP.'}
          </p>
        </header>

        <div className="flex border-b border-outline-variant dark:border-gray-800 overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`whitespace-nowrap px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-primary text-primary dark:text-[#60A5FA] font-bold'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pt-4">
          {activeTab === 'overview' && (
            <div className="animate-in fade-in duration-300">
               {/* Embed PublicValueScreen as it fits the overview well */}
               <PublicValueScreen />
            </div>
          )}

          {activeTab === 'progress' && (
             <div className="animate-in fade-in duration-300">
                <AlumniContributionProgressScreen isSection={true} onNavigate={onNavigate} />
             </div>
          )}

          {activeTab === 'career' && (
             <CareerPlacementScreen />
          )}

          {activeTab === 'pana' && (
             <PanaDashboardScreen />
          )}

          {activeTab === 'public-value' && (
             <div className="animate-in fade-in duration-300">
                <PublicValueScreen />
             </div>
          )}

          {activeTab === 'stories' && (
             <div className="animate-in fade-in duration-300 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3].map(i => (
                  <div key={i} className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
                    <div className="h-48 bg-surface-container dark:bg-gray-700 relative">
                       <img src={`https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80`} alt="Impact" className="w-full h-full object-cover opacity-80" />
                       <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-primary dark:text-blue-400">Environment</div>
                    </div>
                    <div className="p-5">
                       <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2 leading-tight">Empowering Rural Health in East Nusa Tenggara</h3>
                       <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-4 line-clamp-3">A community-driven initiative completely transforming how local clinics operate through sustainable energy models and basic health education.</p>
                       <div className="flex items-center justify-between pt-4 border-t border-outline-variant dark:border-gray-700">
                         <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">DR</div>
                           <span className="text-xs font-medium text-on-surface dark:text-gray-300">Dr. D.R.</span>
                           <span className="material-symbols-outlined text-[14px] text-green-500" title="Verified Alumni">verified</span>
                         </div>
                         <button className="text-xs font-bold text-primary dark:text-blue-400 hover:opacity-80 transition">Read Story</button>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
          )}

          {activeTab === 'mentoring' && (
             <div className="animate-in fade-in duration-300 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl p-5 shadow-sm">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 rounded-full bg-surface-variant dark:bg-gray-700 flex items-center justify-center font-bold text-lg text-on-surface-variant dark:text-gray-400">A{i}</div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
                          <span className="material-symbols-outlined text-[12px]">diversity_3</span> Available Mentor
                        </span>
                      </div>
                      <h3 className="font-bold text-on-surface dark:text-white mb-1">Public ID: A.B.</h3>
                      <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-3">Expert in Data Science & Public Policy</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs px-2 py-1 bg-surface-container dark:bg-gray-700 rounded text-on-surface-variant dark:text-gray-300">Career Mentor</span>
                        <span className="text-xs px-2 py-1 bg-surface-container dark:bg-gray-700 rounded text-on-surface-variant dark:text-gray-300">Tech Sector</span>
                      </div>
                      
                      <button className="w-full py-2 border border-outline-variant dark:border-gray-600 rounded-lg text-sm font-bold text-primary dark:text-blue-400 hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                         Request Mentoring
                      </button>
                   </div>
                 ))}
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
