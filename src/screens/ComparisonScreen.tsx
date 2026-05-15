import React, { useState } from 'react';

export default function ComparisonScreen() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Comparison Mode</h1>
            <p className="text-on-surface-variant dark:text-gray-400 mt-1">Compare LPDP contribution data across years, regions, sectors, or stakeholder groups.</p>
          </div>
          <div className="flex gap-3">
             <select className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl px-4 py-2 text-sm text-on-surface dark:text-white outline-none focus:ring-1 focus:ring-primary">
               <option>Compare Years</option>
               <option>Compare Regions</option>
               <option>Compare Sectors</option>
               <option>Compare Research Fields</option>
             </select>
             <button className="bg-primary text-white font-bold px-4 py-2 rounded-xl text-sm hover:opacity-90 transition">
               <span className="material-symbols-outlined text-[18px] align-middle mr-1">download</span>
               Export Result
             </button>
          </div>
        </header>

        <section className="bg-surface dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-outline-variant dark:divide-gray-800">
             
             {/* Column A */}
             <div className="pt-6 md:pt-0 pr-0 md:pr-8">
                <div className="flex items-center justify-between mb-6">
                  <select className="bg-surface-container-low dark:bg-gray-800 border-none rounded-lg px-4 py-2 text-lg font-bold text-primary dark:text-[#60A5FA] cursor-pointer outline-none">
                    <option>Year 2023</option>
                    <option>Year 2022</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Alumni Contributions</span>
                    <span className="text-xl font-data-tabular font-bold text-primary dark:text-white">5,200</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Research Outputs</span>
                    <span className="text-xl font-data-tabular font-bold text-primary dark:text-white">1,100</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Community Projects</span>
                    <span className="text-xl font-data-tabular font-bold text-primary dark:text-white">340</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Verified Reports</span>
                    <span className="text-xl font-data-tabular font-bold text-primary dark:text-white">2,800</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Top Sector</span>
                    <span className="text-lg font-bold text-primary dark:text-[#EAB308]">Education</span>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-sm font-bold text-on-surface-variant dark:text-gray-500 mb-4 uppercase tracking-wider">Sector Distribution</h4>
                  <div className="h-6 w-full flex rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '40%' }} title="Education"></div>
                    <div className="h-full bg-secondary" style={{ width: '30%' }} title="Health"></div>
                    <div className="h-full bg-tertiary" style={{ width: '20%' }} title="Tech"></div>
                    <div className="h-full bg-outline-variant" style={{ width: '10%' }} title="Other"></div>
                  </div>
                  <div className="flex gap-4 mt-2 text-xs text-on-surface-variant dark:text-gray-400">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary"></div> Ed 40%</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-secondary"></div> Hlth 30%</span>
                  </div>
                </div>
             </div>

             {/* Column B */}
             <div className="pt-8 md:pt-0 pl-0 md:pl-8">
                <div className="flex items-center justify-between mb-6">
                  <select className="bg-surface-container-low dark:bg-gray-800 border-none rounded-lg px-4 py-2 text-lg font-bold text-primary dark:text-[#60A5FA] cursor-pointer outline-none">
                    <option>Year 2024</option>
                    <option>Year 2025</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Alumni Contributions</span>
                    <div className="text-right">
                      <div className="text-xl font-data-tabular font-bold text-primary dark:text-white flex items-center justify-end gap-2">
                        6,700 
                        <span className="text-sm text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center"><span className="material-symbols-outlined text-[12px]">arrow_upward</span> 28%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Research Outputs</span>
                    <div className="text-right">
                      <div className="text-xl font-data-tabular font-bold text-primary dark:text-white flex items-center justify-end gap-2">
                        1,450
                        <span className="text-sm text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center"><span className="material-symbols-outlined text-[12px]">arrow_upward</span> 31%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Community Projects</span>
                    <div className="text-right">
                      <div className="text-xl font-data-tabular font-bold text-primary dark:text-white flex items-center justify-end gap-2">
                        520
                        <span className="text-sm text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center"><span className="material-symbols-outlined text-[12px]">arrow_upward</span> 52%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Verified Reports</span>
                    <div className="text-right">
                      <div className="text-xl font-data-tabular font-bold text-primary dark:text-white flex items-center justify-end gap-2">
                        3,600
                        <span className="text-sm text-green-600 bg-green-100 dark:bg-green-900/30 px-1.5 py-0.5 rounded flex items-center"><span className="material-symbols-outlined text-[12px]">arrow_upward</span> 28%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-end border-b border-outline-variant dark:border-gray-800 pb-3">
                    <span className="text-on-surface dark:text-gray-300">Top Sector</span>
                    <span className="text-lg font-bold text-primary dark:text-[#EAB308]">Health</span>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-sm font-bold text-on-surface-variant dark:text-gray-500 mb-4 uppercase tracking-wider">Sector Distribution</h4>
                  <div className="h-6 w-full flex rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: '38%' }} title="Health"></div>
                    <div className="h-full bg-primary" style={{ width: '30%' }} title="Education"></div>
                    <div className="h-full bg-tertiary" style={{ width: '25%' }} title="Tech"></div>
                    <div className="h-full bg-outline-variant" style={{ width: '7%' }} title="Other"></div>
                  </div>
                  <div className="flex gap-4 mt-2 text-xs text-on-surface-variant dark:text-gray-400">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-secondary"></div> Hlth 38%</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary"></div> Ed 30%</span>
                  </div>
                </div>
             </div>
           </div>

           <div className="mt-8 pt-6 border-t border-outline-variant dark:border-gray-800">
             <div className="flex gap-4 bg-tertiary-container dark:bg-blue-900/20 text-on-tertiary-container dark:text-blue-200 p-4 rounded-xl">
               <span className="material-symbols-outlined flex-shrink-0">lightbulb</span>
               <div>
                 <h4 className="font-bold text-sm mb-1">Key Insight</h4>
                 <p className="text-sm">Public Health contributions increased significantly in 2024, becoming the leading sector. This correlates with the push for regional medical innovation following new policy guidelines.</p>
               </div>
             </div>
           </div>
        </section>

      </div>
    </div>
  );
}
