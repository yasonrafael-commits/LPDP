import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function CareerPlacementScreen() {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [activeTab, setActiveTab] = useState<'jobs' | 'partners'>('jobs');

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-2">{isEn ? 'Career & Placement Hub' : 'Pusat Karier & Penyaluran'}</h2>
            <p className="text-on-surface-variant dark:text-gray-400">
              {isEn ? 'Explore career opportunities from verified partner institutions and connect alumni expertise with national development needs.' : 'Jelajahi lowongan kerja dari mitra institusi terverifikasi dan hubungkan keahlian alumni dengan kebutuhan pembangunan nasional.'}
            </p>
          </div>
          <div className="flex bg-surface-container dark:bg-gray-800 p-1 rounded-xl w-fit">
            <button 
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'jobs' ? 'bg-white dark:bg-gray-700 text-primary dark:text-blue-400 shadow-sm' : 'text-on-surface-variant dark:text-gray-400 hover:text-on-surface'}`}
            >
              {isEn ? 'Job Opportunities' : 'Lowongan Kerja'}
            </button>
            <button 
              onClick={() => setActiveTab('partners')}
              className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'partners' ? 'bg-white dark:bg-gray-700 text-primary dark:text-blue-400 shadow-sm' : 'text-on-surface-variant dark:text-gray-400 hover:text-on-surface'}`}
            >
              {isEn ? 'Partner Institutions' : 'Mitra Institusi'}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
            <select className="bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-on-surface dark:text-white outline-none">
              <option>{isEn ? 'All Sectors' : 'Semua Sektor'}</option>
              <option>Technology</option>
              <option>Healthcare</option>
              <option>Government</option>
              <option>Education</option>
            </select>
            <select className="bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-on-surface dark:text-white outline-none">
              <option>{isEn ? 'All Regions' : 'Semua Wilayah'}</option>
              <option>Jakarta</option>
              <option>Bandung</option>
              <option>Remote</option>
            </select>
            <select className="bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-on-surface dark:text-white outline-none">
              <option>{isEn ? 'Job Type' : 'Tipe Kerja'}</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
            </select>
        </div>

        {activeTab === 'jobs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="border border-outline-variant dark:border-gray-700 rounded-2xl p-5 hover:shadow-md transition bg-surface dark:bg-[#151E2D]">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-xl flex items-center justify-center font-bold text-lg">
                      <span className="material-symbols-outlined">corporate_fare</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-on-surface dark:text-white leading-tight">Data Scientist / AI Researcher</h3>
                      <p className="text-sm text-on-surface-variant dark:text-gray-400 flex items-center gap-1">
                        Ministry of Health <span className="material-symbols-outlined text-[14px] text-green-500" title="Verified Partner">verified</span>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-surface-container-low dark:bg-gray-800 text-on-surface-variant dark:text-gray-300 text-xs rounded-md">Healthcare</span>
                  <span className="px-2 py-1 bg-surface-container-low dark:bg-gray-800 text-on-surface-variant dark:text-gray-300 text-xs rounded-md">Jakarta / Remote</span>
                  <span className="px-2 py-1 bg-surface-container-low dark:bg-gray-800 text-on-surface-variant dark:text-gray-300 text-xs rounded-md">Full-time</span>
                  <span className="px-2 py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 text-xs rounded-md font-bold border border-primary/20">High Contribution Relevance</span>
                </div>
                
                <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 line-clamp-2">
                  Join our national task force to develop AI models for early outbreak detection across the archipelago. This role directly contributes to national health security.
                </p>
                
                <div className="flex items-center justify-between border-t border-outline-variant dark:border-gray-700 pt-4">
                  <span className="text-xs text-on-surface-variant dark:text-gray-400">Deadline: 25 Aug 2026</span>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 border border-outline-variant dark:border-gray-600 rounded-lg text-sm font-bold text-on-surface dark:text-white hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                      View Job
                    </button>
                    <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition">
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'partners' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
               <div key={i} className="border border-outline-variant dark:border-gray-700 rounded-2xl p-5 hover:shadow-md transition bg-surface dark:bg-[#151E2D] flex flex-col">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 bg-surface-container dark:bg-gray-800 rounded-full border border-outline-variant dark:border-gray-700 flex items-center justify-center text-on-surface-variant dark:text-gray-400">
                      <span className="material-symbols-outlined text-[24px]">account_balance</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-on-surface dark:text-white leading-tight flex items-center gap-1">National Data Agency <span className="material-symbols-outlined text-[14px] text-green-500" title="Verified Partner">verified</span></h3>
                      <p className="text-xs text-on-surface-variant dark:text-gray-400">Government & Policy</p>
                    </div>
                 </div>
                 <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-4 flex-1">
                   Official government body responsible for national data integration and public sector AI advancement.
                 </p>
                 <div className="bg-surface-container-low dark:bg-gray-800 rounded-xl p-3 flex justify-between items-center mt-auto">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-on-surface-variant dark:text-gray-500 tracking-wider">Open Roles</p>
                      <p className="font-bold text-primary dark:text-blue-400">12 Positions</p>
                    </div>
                    <button className="w-8 h-8 rounded-full bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center hover:bg-primary/20 transition">
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                 </div>
               </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
