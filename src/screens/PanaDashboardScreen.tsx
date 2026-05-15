import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PanaDashboardScreen() {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-2">{isEn ? 'Alumni Service & PANA Dashboard' : 'Dashboard Pengabdian Alumni & PANA'}</h2>
        <p className="text-on-surface-variant dark:text-gray-400 mb-8 max-w-3xl">
          {isEn ? 'Explore alumni service programs, community contribution, and public impact activities.' : 'Eksplorasi program pengabdian alumni, kontribusi masyarakat, dan kegiatan dampak publik.'}
        </p>

        {/* Public Dashboard Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Service Programs', val: '248', icon: 'volunteer_activism' },
            { label: 'Alumni Involved', val: '1,240', icon: 'groups' },
            { label: 'Regions Reached', val: '34 Prov', icon: 'map' },
            { label: 'Beneficiaries', val: '50,000+', icon: 'emoji_people' }
          ].map((stat, i) => (
             <div key={i} className="bg-surface-container-low dark:bg-[#151E2D] border border-outline-variant dark:border-gray-700 rounded-2xl p-4 flex flex-col hover:border-primary/30 transition">
                <span className="material-symbols-outlined text-primary dark:text-blue-400 mb-2">{stat.icon}</span>
                <span className="text-[10px] font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider mb-1">{stat.label}</span>
                <span className="text-2xl font-bold text-on-surface dark:text-white">{stat.val}</span>
             </div>
          ))}
        </div>

        <div className="flex justify-between items-end mb-6">
          <h3 className="text-xl font-bold text-on-surface dark:text-white">Active Service Programs</h3>
          <button className="text-sm font-bold text-primary dark:text-blue-400 hover:underline">View All</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {[1, 2, 3].map(i => (
             <div key={i} className="border border-outline-variant dark:border-gray-700 rounded-2xl p-5 hover:shadow-md transition bg-surface dark:bg-[#151E2D] flex flex-col">
                <span className="inline-flex w-fit items-center gap-1 text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 border border-green-200 dark:border-green-800/40 mb-3">
                   <span className="material-symbols-outlined text-[12px]">verified</span> Verified Program
                </span>
                <h4 className="font-bold text-lg text-on-surface dark:text-white mb-2 leading-tight">Mata Garuda Mengajar: Rural Literacy Drive</h4>
                <div className="flex items-center gap-4 text-xs text-on-surface-variant dark:text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">category</span> Education</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span> Papua</span>
                </div>
                
                <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 flex-1 line-clamp-3">
                  A nationwide alumni initiative focused on improving fundamental literacy and digital skills for students in remote regions.
                </p>

                <div className="bg-surface-container-low dark:bg-gray-800 rounded-xl p-3 mb-4 flex justify-between">
                   <div>
                     <p className="text-[10px] uppercase font-bold text-on-surface-variant dark:text-gray-500 mb-1">Alumni Involved</p>
                     <p className="font-bold text-on-surface dark:text-gray-200">120</p>
                   </div>
                   <div>
                     <p className="text-[10px] uppercase font-bold text-on-surface-variant dark:text-gray-500 mb-1">Beneficiaries</p>
                     <p className="font-bold text-on-surface dark:text-gray-200">5000+</p>
                   </div>
                </div>

                <button className="w-full py-2 border border-outline-variant dark:border-gray-600 rounded-lg text-sm font-bold text-primary dark:text-blue-400 hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                   View Program
                </button>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
