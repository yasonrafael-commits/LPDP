import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PublicValueReportScreen() {
  const { t, language } = useLanguage();
  const [reportLang, setReportLang] = useState<'EN' | 'ID'>(language);

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between md:items-end gap-6 border-b border-outline-variant dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-3">Public Value Report 2025</h1>
            <p className="text-base text-on-surface-variant dark:text-gray-400 max-w-3xl leading-relaxed">
               An overview of the tangible return on investment from LPDP scholarships, measured not just in degrees earned, but in active years of service and strategic contributions to Indonesia's development.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0 items-end">
             <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant dark:text-gray-400">
               <label htmlFor="reportLang">Report Language:</label>
               <select 
                 id="reportLang"
                 value={reportLang}
                 onChange={(e) => setReportLang(e.target.value as 'EN' | 'ID')}
                 className="bg-surface border border-outline-variant dark:bg-gray-800 dark:border-gray-700 py-1 px-2 rounded outline-none"
               >
                 <option value="EN">English</option>
                 <option value="ID">Bahasa Indonesia</option>
               </select>
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-surface text-on-surface border border-outline-variant rounded-full text-sm font-bold... dark:bg-gray-800 dark:border-gray-700 dark:text-white hover:bg-surface-variant dark:hover:bg-gray-700 transition">
               <span className="material-symbols-outlined text-[18px]">download</span>
               {reportLang === 'EN' ? 'Download English Report' : 'Unduh Laporan Bahasa Indonesia'}
             </button>
          </div>
        </header>

        {/* 2N+1 Service Obligation Highlights */}
        <section className="space-y-6 pt-4">
           <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-green-600 dark:text-green-500 text-[28px]">social_leaderboard</span>
              <h2 className="text-2xl font-bold text-on-surface dark:text-white">Contribution Impact</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-8 shadow-sm flex flex-col justify-center items-center text-center">
                 <h3 className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-4">Total Active Service Years</h3>
                 <p className="text-5xl font-data-tabular font-bold text-primary dark:text-blue-400 mb-2">142,500+</p>
                 <p className="text-sm text-green-600 dark:text-green-400 font-bold flex items-center justify-center gap-1">
                   <span className="material-symbols-outlined text-[16px]">trending_up</span> +12% from 2024
                 </p>
                 <p className="text-xs text-on-surface-variant dark:text-gray-500 mt-4 max-w-[200px] leading-relaxed">
                   Cumulative years served by alumni post-graduation, directly contributing to the national economy.
                 </p>
              </div>

              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                 
                 <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                   <h3 className="text-sm font-bold text-on-surface dark:text-white mb-4">Service Completion Rate</h3>
                   <div className="space-y-4">
                     <div>
                       <div className="flex justify-between text-xs mb-1">
                         <span className="font-bold text-on-surface-variant dark:text-gray-400">Successfully Completed Contribution</span>
                         <span className="font-bold font-data-tabular text-on-surface dark:text-gray-200">88%</span>
                       </div>
                       <div className="w-full bg-surface-container dark:bg-gray-800 rounded-full h-2">
                         <div className="bg-green-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                       </div>
                     </div>
                     <div>
                       <div className="flex justify-between text-xs mb-1">
                         <span className="font-bold text-on-surface-variant dark:text-gray-400">Currently Serving (Active)</span>
                         <span className="font-bold font-data-tabular text-on-surface dark:text-gray-200">10%</span>
                       </div>
                       <div className="w-full bg-surface-container dark:bg-gray-800 rounded-full h-2">
                         <div className="bg-blue-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                       </div>
                     </div>
                     <div>
                       <div className="flex justify-between text-xs mb-1">
                         <span className="font-bold text-on-surface-variant dark:text-gray-400">Exceptions / Under Review</span>
                         <span className="font-bold font-data-tabular text-on-surface dark:text-gray-200">2%</span>
                       </div>
                       <div className="w-full bg-surface-container dark:bg-gray-800 rounded-full h-2">
                         <div className="bg-gray-400 h-2 rounded-full" style={{ width: '2%' }}></div>
                       </div>
                     </div>
                   </div>
                 </div>

                 <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                   <h3 className="text-sm font-bold text-on-surface dark:text-white mb-4">Top Contribution Sectors</h3>
                   <ul className="space-y-3">
                     <li className="flex items-center justify-between text-sm">
                       <span className="flex items-center gap-2 text-on-surface-variant dark:text-gray-300">
                         <span className="w-2 h-2 rounded-full bg-blue-500"></span> Education & Research
                       </span>
                       <span className="font-bold font-data-tabular">34%</span>
                     </li>
                     <li className="flex items-center justify-between text-sm">
                       <span className="flex items-center gap-2 text-on-surface-variant dark:text-gray-300">
                         <span className="w-2 h-2 rounded-full bg-blue-400"></span> Public Administration
                       </span>
                       <span className="font-bold font-data-tabular">28%</span>
                     </li>
                     <li className="flex items-center justify-between text-sm">
                       <span className="flex items-center gap-2 text-on-surface-variant dark:text-gray-300">
                         <span className="w-2 h-2 rounded-full bg-blue-300"></span> Healthcare
                       </span>
                       <span className="font-bold font-data-tabular">15%</span>
                     </li>
                     <li className="flex items-center justify-between text-sm">
                       <span className="flex items-center gap-2 text-on-surface-variant dark:text-gray-300">
                         <span className="w-2 h-2 rounded-full bg-outline-variant dark:bg-gray-600"></span> Other Sectors
                       </span>
                       <span className="font-bold font-data-tabular">23%</span>
                     </li>
                   </ul>
                 </div>

              </div>
           </div>
        </section>

        {/* Narrative / Case Studies Placeholder */}
        <section className="space-y-6 pt-12 border-t border-outline-variant dark:border-gray-800">
           <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-2">Real Stories of Return</h2>
                <p className="text-on-surface-variant dark:text-gray-400 text-sm max-w-2xl">
                  Numbers only tell part of the story. Here is how our alumni are actively fulfilling their contribution obligation to build a better Indonesia.
                </p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-low dark:bg-gray-800/30 border border-outline-variant dark:border-gray-800 rounded-2xl p-6">
                 <div className="flex items-start gap-4 mb-4">
                   <div className="w-12 h-12 rounded-full bg-primary/20 dark:bg-blue-900/40 border border-primary/30 dark:border-blue-800 shrink-0"></div>
                   <div>
                     <h4 className="font-bold text-on-surface dark:text-white text-lg">Dr. Andi Pratama</h4>
                     <p className="text-xs text-on-surface-variant dark:text-gray-400 italic">Contribution Status: Active (Year 4 of 9)</p>
                     <p className="text-sm text-primary dark:text-blue-400 font-medium">Head of Research, Eijkman Institute</p>
                   </div>
                 </div>
                 <p className="text-sm text-on-surface-variant dark:text-gray-300 leading-relaxed">
                   "Returning to Indonesia was never a question. The contribution framework simply formalized my commitment. Over the last 4 years, I've led a team developing low-cost diagnostic tools for tropical diseases, directly impacting public health in remote areas."
                 </p>
              </div>
              
              <div className="bg-surface-container-low dark:bg-gray-800/30 border border-outline-variant dark:border-gray-800 rounded-2xl p-6">
                 <div className="flex items-start gap-4 mb-4">
                   <div className="w-12 h-12 rounded-full bg-primary/20 dark:bg-blue-900/40 border border-primary/30 dark:border-blue-800 shrink-0"></div>
                   <div>
                     <h4 className="font-bold text-on-surface dark:text-white text-lg">Siti Nurbaya, M.PP</h4>
                     <p className="text-xs text-on-surface-variant dark:text-gray-400 italic">Contribution Status: Completed</p>
                     <p className="text-sm text-primary dark:text-blue-400 font-medium">Policy Advisor, Ministry of Finance</p>
                   </div>
                 </div>
                 <p className="text-sm text-on-surface-variant dark:text-gray-300 leading-relaxed">
                   "I completed my contribution obligation last year, but my service continues. The scholarship allowed me to gain crucial insights in public economics, which I now apply in formulating national budget efficiencies."
                 </p>
              </div>
           </div>
        </section>

      </div>
    </div>
  );
}
