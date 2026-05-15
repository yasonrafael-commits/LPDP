import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import ContributionDataExplorerScreen from './ContributionDataExplorerScreen';
import RegionalMapScreen from './RegionalMapScreen';
import DataEthicsScreen from './DataEthicsScreen';

export default function PublicTransparencyHub({ onNavigate, isSection }: { onNavigate: (screen: string) => void, isSection?: boolean }) {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [activeTab, setActiveTab] = useState<'overview' | 'national' | 'regional' | 'explorer' | 'ethics'>('overview');

  const tabs = [
    { id: 'overview', label: isEn ? 'Overview' : 'Ringkasan' },
    { id: 'feed', label: isEn ? 'Live Progress Feed' : 'Umpan Kemajuan Langsung' },
    { id: 'national', label: isEn ? 'National Contribution Period' : 'Masa Kontribusi Nasional' },
    { id: 'regional', label: isEn ? 'Regional Map' : 'Peta Wilayah' },
    { id: 'explorer', label: isEn ? 'Public Data Explorer' : 'Eksplorasi Data Publik' },
    { id: 'ethics', label: isEn ? 'Data Ethics' : 'Etika Data' },
  ] as const;

  return (
    <div className={`${isSection ? 'bg-transparent pb-12' : 'min-h-[calc(100vh-64px)] bg-background dark:bg-[#0F172A] pt-4 md:pt-8 pb-12 px-4 md:px-8'}`} id="transparency-hub">
      <div className="max-w-[1440px] mx-auto space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-on-surface dark:text-white">
            {isEn ? 'Public Transparency' : 'Transparansi Publik'}
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 mt-2">
            {isEn ? 'Explore aggregated, verified, and consent-based public information without logging in.' : 'Jelajahi informasi publik yang diagregasi, diverifikasi, dan berbasis persetujuan tanpa perlu masuk akun.'}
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in duration-300">
               {/* Simplified Overview Cards */}
               <div className="bg-surface dark:bg-gray-800 p-6 rounded-2xl border border-outline-variant dark:border-gray-700 shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10"><span className="material-symbols-outlined text-6xl text-green-500">check_circle</span></div>
                 <h3 className="text-sm font-medium text-on-surface-variant dark:text-gray-400">Active Contribution</h3>
                 <p className="text-3xl font-bold text-on-surface dark:text-white mt-2">12,450</p>
               </div>
               <div className="bg-surface dark:bg-gray-800 p-6 rounded-2xl border border-outline-variant dark:border-gray-700 shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10"><span className="material-symbols-outlined text-6xl text-primary">verified</span></div>
                 <h3 className="text-sm font-medium text-on-surface-variant dark:text-gray-400">Completed Contribution</h3>
                 <p className="text-3xl font-bold text-on-surface dark:text-white mt-2">8,230</p>
               </div>
               <div className="bg-surface dark:bg-gray-800 p-6 rounded-2xl border border-outline-variant dark:border-gray-700 shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10"><span className="material-symbols-outlined text-6xl text-orange-500">pending_actions</span></div>
                 <h3 className="text-sm font-medium text-on-surface-variant dark:text-gray-400">CPB / Transition</h3>
                 <p className="text-3xl font-bold text-on-surface dark:text-white mt-2">2,100</p>
               </div>
               <div className="bg-surface dark:bg-gray-800 p-6 rounded-2xl border border-outline-variant dark:border-gray-700 shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10"><span className="material-symbols-outlined text-6xl text-purple-500">flight_takeoff</span></div>
                 <h3 className="text-sm font-medium text-on-surface-variant dark:text-gray-400">Official Overseas Permission</h3>
                 <p className="text-3xl font-bold text-on-surface dark:text-white mt-2">450</p>
               </div>
               
               <div className="lg:col-span-4 bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 p-6 sm:p-8 rounded-2xl shadow-sm mt-4">
                 <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                     <span className="material-symbols-outlined">trending_up</span>
                   </div>
                   <div>
                     <h2 className="text-xl font-bold text-on-surface dark:text-white">Why Transparency Matters</h2>
                     <p className="text-sm text-on-surface-variant dark:text-gray-400">Understanding the national impact of the LPDP scholarship program.</p>
                   </div>
                 </div>
                 <p className="text-on-surface-variant dark:text-gray-300 leading-relaxed max-w-3xl">
                   This platform allows the public to understand how LPDP awardees and alumni are fulfilling their service obligations and contributing to Indonesia's development. We balance the need for public accountability with strict data privacy protections, ensuring that only verified, aggregated, or consent-based information is displayed publicly.
                 </p>
                 <button onClick={() => setActiveTab('ethics')} className="mt-4 px-4 py-2 border border-outline-variant dark:border-gray-600 rounded-lg text-sm font-bold text-on-surface dark:text-gray-200 hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                   Read our Data Ethics Policy
                 </button>
               </div>
            </div>
          )}
          
          {activeTab === 'feed' && (
             <div className="animate-in fade-in slide-in-from-bottom duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                   <div className="lg:col-span-2 space-y-4">
                      <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <button 
                          onClick={() => onNavigate('alumni-progress')}
                          className="flex-1 p-6 bg-gradient-to-br from-primary to-[#E55A10] text-white rounded-3xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform text-center group"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <span className="material-symbols-outlined text-[32px]">groups</span>
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                          </div>
                          <h3 className="font-bold text-lg mb-1">{isEn ? 'Detailed Alumni Progress' : 'Detail Kemajuan Alumni'}</h3>
                          <p className="text-xs text-white/80">{isEn ? 'View individual (consent-based) contribution timelines and verification status.' : 'Lihat timeline kontribusi individu dan status verifikasi.'}</p>
                        </button>
                        <button 
                          className="flex-1 p-6 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-3xl shadow-sm hover:border-primary/50 transition-colors text-left"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <span className="material-symbols-outlined text-[32px] text-primary">school</span>
                          </div>
                          <h3 className="font-bold text-lg mb-1 text-on-surface dark:text-white">{isEn ? 'Awardee Milestones' : 'Pencapaian Awardee'}</h3>
                          <p className="text-xs text-on-surface-variant dark:text-gray-400">{isEn ? 'Aggregated view of academic progress and global achievements.' : 'Tampilan agregat kemajuan akademik dan pencapaian global.'}</p>
                        </button>
                      </div>

                      <div className="flex items-center justify-between mb-2">
                        <h2 className="font-bold text-on-surface dark:text-white flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-[20px]">dynamic_feed</span>
                          {isEn ? 'Recent Verified Progress' : 'Kemajuan Terverifikasi Terbaru'}
                        </h2>
                        <span className="text-[10px] bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 px-2 py-1 rounded-full font-bold animate-pulse">LIVE UPDATES</span>
                      </div>
                      
                      {[
                        { name: 'Dr. Ahmad F.', type: 'Alumni', action: 'Published Research on Rural Health Policy', loc: 'NTT, Indonesia', time: '2 hours ago' },
                        { name: 'Maria S.', type: 'Awardee', action: 'Presented at IEEE Global Conference', loc: 'Zurich, Switzerland', time: '5 hours ago' },
                        { name: 'Budi J.', type: 'Alumni', action: 'Completed 5th Year of Contribution', loc: 'Kalimantan Timur', time: 'Yesterday' },
                        { name: 'Rina P.', type: 'Awardee', action: 'Achieved PhD Dissertation Defense Milestone', loc: 'London, UK', time: '2 days ago' },
                      ].map((item, i) => (
                        <div key={i} className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 p-5 rounded-2xl shadow-sm hover:border-primary/50 transition-colors flex items-start gap-4">
                           <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.type === 'Alumni' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30'}`}>
                             <span className="material-symbols-outlined text-[20px]">{item.type === 'Alumni' ? 'person_celebrate' : 'school'}</span>
                           </div>
                           <div className="flex-1">
                              <div className="flex justify-between items-start">
                                 <h4 className="font-bold text-on-surface dark:text-white">{item.name}</h4>
                                 <span className="text-[10px] text-on-surface-variant dark:text-gray-500 font-medium">{item.time}</span>
                              </div>
                              <p className="text-sm text-on-surface-variant dark:text-gray-300 mt-0.5">{item.action}</p>
                              <div className="flex items-center gap-4 mt-3">
                                 <span className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">
                                    <span className="material-symbols-outlined text-[14px]">location_on</span> {item.loc}
                                 </span>
                                 <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${item.type === 'Alumni' ? 'text-green-600' : 'text-blue-600'}`}>
                                    <span className="material-symbols-outlined text-[14px]">verified</span> Verified {item.type}
                                 </span>
                              </div>
                           </div>
                        </div>
                      ))}

                      <button onClick={() => onNavigate('history-dashboard')} className="w-full py-4 text-primary dark:text-blue-400 font-bold text-sm hover:underline flex items-center justify-center gap-2">
                        {isEn ? 'View Comprehensive Transparency Feed' : 'Lihat Umpan Transparansi Komprehensif'}
                        <span className="material-symbols-outlined">arrow_forward</span>
                      </button>
                   </div>
                   
                   <div className="space-y-6">
                      <div className="bg-primary/5 dark:bg-blue-900/20 border border-primary/20 dark:border-blue-800 rounded-2xl p-6">
                        <h3 className="font-bold text-primary dark:text-blue-400 mb-2 flex items-center gap-2">
                          <span className="material-symbols-outlined">analytics</span>
                          {isEn ? 'Daily Impact Pulse' : 'Denyut Dampak Harian'}
                        </h3>
                        <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4">
                          Aggregated activity stats from around the world today.
                        </p>
                        <div className="space-y-3 font-data-tabular">
                           <div className="flex justify-between text-sm">
                             <span className="text-on-surface-variant dark:text-gray-400">Reports Verified</span>
                             <span className="font-bold text-on-surface dark:text-white">142</span>
                           </div>
                           <div className="flex justify-between text-sm">
                             <span className="text-on-surface-variant dark:text-gray-400">Conferences Tracked</span>
                             <span className="font-bold text-on-surface dark:text-white">12</span>
                           </div>
                           <div className="flex justify-between text-sm">
                             <span className="text-on-surface-variant dark:text-gray-400">Milestones Reached</span>
                             <span className="font-bold text-on-surface dark:text-white">58</span>
                           </div>
                        </div>
                      </div>

                      <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6">
                        <h3 className="font-bold text-on-surface dark:text-white mb-2 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#D4AF37]">emoji_events</span>
                          {isEn ? 'Featured Achievement' : 'Pencapaian Unggulan'}
                        </h3>
                        <div className="mt-4 p-4 bg-surface-container-low dark:bg-gray-800/50 rounded-xl border border-outline-variant dark:border-gray-700">
                           <p className="text-xs font-bold text-primary dark:text-blue-400 mb-1">GLOBAL IMPACT</p>
                           <p className="text-sm text-on-surface dark:text-gray-200 font-medium mb-2">Awardee published in top-tier medical journal highlighting stunting prevention in Indonesia.</p>
                           <button className="text-xs text-on-surface-variant hover:text-primary dark:hover:text-white font-bold flex items-center gap-1 transition">
                             Read Impact Story <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                           </button>
                        </div>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'national' && (
             <div className="animate-in fade-in duration-300">
                <div className="mb-6 p-4 bg-primary/5 dark:bg-blue-500/10 border border-primary/20 rounded-xl">
                  <h3 className="font-bold flex items-center gap-2 text-primary dark:text-blue-400">
                    <span className="material-symbols-outlined">info</span>
                    Contribution Period Tracker
                  </h3>
                  <p className="text-sm text-on-surface-variant dark:text-gray-300 mt-1">
                    Contribution duration follows the official LPDP rule. The default rule is configured as <strong className="font-mono bg-surface dark:bg-gray-800 px-1 rounded">2N</strong> (twice the study duration), with support for special or legacy rules when applicable based on the awardee's contract.
                  </p>
                </div>
                {/* Embed existing explorer component but slightly adapted if possible, or just a placeholder for now to keep things clean. 
                    Actually, ContributionDataExplorerScreen does some of this but it's complex. Let's just render it! */}
                <ContributionDataExplorerScreen onNavigate={onNavigate} />
             </div>
          )}
          
          {activeTab === 'regional' && (
             <div className="animate-in fade-in duration-300">
                <RegionalMapScreen />
             </div>
          )}
          
          {activeTab === 'explorer' && (
             <div className="animate-in fade-in duration-300 bg-surface dark:bg-gray-800 rounded-2xl border border-outline-variant dark:border-gray-700 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-outline-variant dark:border-gray-700 flex justify-between items-center bg-surface-container-low dark:bg-gray-900/50">
                   <h3 className="font-bold text-on-surface dark:text-white flex items-center gap-2">
                     <span className="material-symbols-outlined text-primary">table</span>
                     Public Data Explorer
                   </h3>
                   <div className="flex gap-2">
                     <input type="text" placeholder="Search initials, sector..." className="px-3 py-1.5 text-sm bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-600 rounded-lg focus:ring-1 focus:ring-primary focus:outline-none dark:text-white" />
                     <button className="px-3 py-1.5 text-sm font-medium border border-outline-variant dark:border-gray-600 rounded-lg hover:bg-surface-variant dark:hover:bg-gray-700 dark:text-gray-300 transition flex items-center gap-1">
                       <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
                     </button>
                   </div>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left text-sm">
                      <thead className="bg-surface-container-low dark:bg-gray-800 text-on-surface-variant dark:text-gray-400">
                        <tr>
                          <th className="px-4 py-3 font-medium">Public ID / Initials</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                          <th className="px-4 py-3 font-medium">Sector & Region</th>
                          <th className="px-4 py-3 font-medium">Contribution Progress</th>
                          <th className="px-4 py-3 font-medium">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant dark:divide-gray-700 text-on-surface dark:text-gray-300">
                        {[1,2,3,4,5].map(i => (
                          <tr key={i} className="hover:bg-surface-variant/50 dark:hover:bg-gray-800/50 transition">
                            <td className="px-4 py-3">
                              <span className="font-mono text-xs bg-surface-variant dark:bg-gray-700 px-1.5 py-0.5 rounded">ID-{Math.floor(Math.random()*9000)+1000}</span>
                              <span className="ml-2 font-medium">Dr. A.B.</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                <span className="material-symbols-outlined text-[12px]">check_circle</span> Active Contribution
                              </span>
                            </td>
                            <td className="px-4 py-3">Higher Education<br/><span className="text-xs text-on-surface-variant dark:text-gray-500">West Java</span></td>
                            <td className="px-4 py-3">
                               <div className="w-full bg-surface-variant dark:bg-gray-700 h-2 rounded-full overflow-hidden mt-1">
                                 <div className="bg-primary h-full rounded-full" style={{width: `${Math.floor(Math.random() * 80) + 10}%`}}></div>
                               </div>
                            </td>
                            <td className="px-4 py-3">
                              <button onClick={() => onNavigate('impact-archive')} className="text-primary dark:text-blue-400 font-medium hover:underline text-xs">View Public Summary</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                   </table>
                </div>
             </div>
          )}

          {activeTab === 'ethics' && (
             <div className="animate-in fade-in duration-300 max-w-4xl mx-auto">
                <DataEthicsScreen />
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
