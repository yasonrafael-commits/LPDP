import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ResearchExplorerScreen from './ResearchExplorerScreen';
import CollaborationHubScreen from './CollaborationHubScreen';
import ImpactArchiveScreen from './ImpactArchiveScreen';

export default function ResearchCollaborationHub({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [activeTab, setActiveTab] = useState<'explorer' | 'thesis-dissertation' | 'collaboration' | 'archive'>('explorer');

  const tabs = [
    { id: 'explorer', label: isEn ? 'Research Explorer' : 'Eksplorasi Riset' },
    { id: 'thesis-dissertation', label: isEn ? 'Thesis & Dissertation Repository' : 'Repositori Tesis & Disertasi' },
    { id: 'collaboration', label: isEn ? 'Collaboration Hub' : 'Hub Kolaborasi' },
    { id: 'archive', label: isEn ? 'Impact Archive' : 'Arsip Dampak' },
  ] as const;

  return (
    <div className="w-full min-h-[calc(100vh-64px)] bg-background dark:bg-[#0F172A] pt-4 md:pt-8 pb-12 px-4 md:px-8">
      <div className="max-w-[1440px] mx-auto space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-on-surface dark:text-white">
            {isEn ? 'Research, Thesis & Dissertation Hub' : 'Pusat Riset, Tesis & Disertasi'}
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 mt-2">
            {isEn ? 'Share research, explore thesis and dissertation work, and build collaboration around public value.' : 'Bagikan riset, eksplorasi karya tesis dan disertasi, serta bangun kolaborasi di seputar nilai publik.'}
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
          {activeTab === 'explorer' && (
             <div className="animate-in fade-in duration-300">
                <ResearchExplorerScreen onNavigate={onNavigate} />
             </div>
          )}

          {activeTab === 'thesis-dissertation' && (
             <div className="animate-in fade-in duration-300">
                <div className="flex flex-wrap gap-3 mb-6">
                    <select className="bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-on-surface dark:text-white outline-none">
                      <option>{isEn ? 'All Research Fields' : 'Semua Bidang Riset'}</option>
                      <option>Engineering</option>
                      <option>Public Policy</option>
                      <option>Health Sciences</option>
                    </select>
                    <select className="bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-on-surface dark:text-white outline-none">
                      <option>{isEn ? 'SDG Category' : 'Kategori SDG'}</option>
                      <option>SDG 3</option>
                      <option>SDG 4</option>
                      <option>SDG 7</option>
                    </select>
                    <select className="bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-on-surface dark:text-white outline-none">
                      <option>{isEn ? 'Publication Status' : 'Status Publikasi'}</option>
                      <option>Published</option>
                      <option>In Progress</option>
                      <option>Open for Collaboration</option>
                    </select>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 {[{
                    field: 'Engineering • SDG 7', 
                    title: 'Optimizing Renewable Grid Integration in Archipelagic Contexts', 
                    author: 'A.S.', degree: 'PhD', uni: 'MIT (2025)',
                    desc: 'A dissertation project exploring the feasibility of micro-grid solar integrations across 10 islands in Eastern Indonesia. Indicates a 20% potential efficiency gain over legacy diesel systems.',
                    status: 'Open for Collaboration', statusColor: 'orange'
                 }, {
                    field: 'Healthcare • SDG 3', 
                    title: 'AI-Driven Early Diagnostics for Neglected Tropical Diseases', 
                    author: 'B.R.', degree: 'Master', uni: 'Univ. of Oxford (2024)',
                    desc: 'A machine learning model applied to identify regional outbreaks. Shows promising 85% accuracy in beta tests at local clinics.',
                    status: 'In Progress', statusColor: 'blue'
                 }, {
                    field: 'Public Policy • SDG 1', 
                    title: 'Efficacy of Direct Cash Transfers on Rural Education Wait-Rates', 
                    author: 'C.M.', degree: 'Master', uni: 'LSE (2025)',
                    desc: 'An empirical study of policy impacts in Eastern Indonesia covering 5 years of post-implementation data.',
                    status: 'Open for Collaboration', statusColor: 'orange'
                 }, {
                    field: 'Agri-Tech • SDG 2', 
                    title: 'IoT implementation for Precision Farming in Drought-Prone Areas', 
                    author: 'D.K.', degree: 'PhD', uni: 'Wageningen Univ. (2023)',
                    desc: 'Published thesis now turned into a start-up initiative aiding 50+ local farmers to reduce water usage by 30%.',
                    status: 'Published', statusColor: 'green'
                 }].map((thesis, i) => (
                   <div key={i} className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm flex flex-col h-full hover:shadow-lg transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-xs font-bold px-2 py-0.5 bg-surface-container dark:bg-gray-700 text-on-surface-variant dark:text-gray-300 rounded uppercase tracking-wider">{thesis.field}</span>
                         <span className="text-xs font-bold text-green-600 dark:text-green-400 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">public</span> Public Author</span>
                      </div>
                      <h3 className="text-lg font-bold text-on-surface dark:text-white mb-2 leading-snug">
                         {thesis.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-4">
                         <p className="text-xs font-medium text-primary dark:text-blue-400 flex items-center gap-1">{thesis.author}</p>
                         <span className="text-xs text-on-surface-variant dark:text-gray-400">• {thesis.degree} • {thesis.uni}</span>
                      </div>
                      <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 flex-1">
                        {thesis.desc}
                      </p>
                      
                      <div className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded bg-${thesis.statusColor}-100 text-${thesis.statusColor}-700 dark:bg-${thesis.statusColor}-900/30 dark:text-${thesis.statusColor}-400 border border-${thesis.statusColor}-200 dark:border-${thesis.statusColor}-800/30 mb-4 w-fit`}>
                         <span className="material-symbols-outlined text-[14px]">{thesis.status === 'Open for Collaboration' ? 'handshake' : (thesis.status === 'Published' ? 'check_circle' : 'hourglass_bottom')}</span> {thesis.status}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-outline-variant dark:border-gray-700 mt-auto">
                        <button className="text-xs font-bold bg-primary text-white hover:bg-primary/90 transition py-2 px-3 rounded-lg shadow-sm">View Abstract</button>
                        <button className="text-xs font-bold bg-surface-container dark:bg-gray-700 text-on-surface dark:text-white hover:bg-surface-variant transition py-2 px-3 rounded-lg">Download Abstract</button>
                        <button className="text-xs font-bold text-primary dark:text-blue-400 hover:opacity-80 transition py-2 px-3 border border-primary/30 rounded-lg">View Publication</button>
                        {thesis.status === 'Open for Collaboration' && <button className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/10 transition py-2 px-3 rounded-lg flex items-center gap-1"> <span className="material-symbols-outlined text-[14px]">mail</span> Request Collab</button>}
                      </div>
                   </div>
                 ))}
                 </div>
             </div>
          )}

          {activeTab === 'collaboration' && (
             <div className="animate-in fade-in duration-300">
                <CollaborationHubScreen onNavigate={onNavigate} />
             </div>
          )}

          {activeTab === 'archive' && (
             <div className="animate-in fade-in duration-300">
                <ImpactArchiveScreen onNavigate={onNavigate} />
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
