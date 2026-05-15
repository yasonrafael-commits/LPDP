import React from 'react';

export default function AdminDataQualityScreen() {
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
             <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Data Quality & Verification Dashboard</h1>
             <p className="text-on-surface-variant dark:text-gray-400 mt-1 max-w-2xl">Monitor the reliability, verification status, and integrity of alumni contribution data.</p>
          </div>
          <div className="flex gap-2">
             <button className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white font-bold px-4 py-2 rounded-xl text-sm hover:bg-surface-variant dark:hover:bg-gray-700 transition shadow-sm">
                Run Quality Audit
             </button>
             <button className="bg-primary dark:bg-blue-600 text-white font-bold px-4 py-2 rounded-xl text-sm hover:opacity-90 transition shadow-sm">
                Export Audit Log
             </button>
          </div>
        </header>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border l-4 border-l-4 border-outline-variant dark:border-gray-700 border-l-green-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Verified Records</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">28,401</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border l-4 border-l-4 border-outline-variant dark:border-gray-700 border-l-primary dark:border-l-blue-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Self-Reported</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">14,290</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border l-4 border-l-4 border-outline-variant dark:border-gray-700 border-l-orange-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Under Review</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">342</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border l-4 border-l-4 border-outline-variant dark:border-gray-700 border-l-error dark:border-l-red-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Correction Flags</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">89</p>
           </div>
        </div>

        {/* Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
             <h3 className="text-lg font-bold text-on-surface dark:text-white mb-6">Verification Status by Sector</h3>
             <div className="space-y-4">
                {['Education', 'Health', 'Public Policy', 'Technology'].map((sector, i) => {
                  const verified = [70, 85, 60, 45][i];
                   return (
                     <div key={sector}>
                       <div className="flex justify-between text-xs font-bold mb-1">
                         <span className="text-on-surface-variant dark:text-gray-300">{sector}</span>
                         <span className="text-on-surface dark:text-gray-400">{verified}% Verified</span>
                       </div>
                       <div className="w-full bg-surface-container dark:bg-gray-800 rounded-full h-2 overflow-hidden flex">
                          <div className="bg-green-500 h-full" style={{ width: `${verified}%` }}></div>
                          <div className="bg-primary/30 h-full" style={{ width: `${100 - verified}%` }}></div>
                       </div>
                     </div>
                   );
                })}
             </div>
             <div className="flex gap-4 mt-6 text-xs text-on-surface-variant dark:text-gray-400 justify-center">
                <span className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded bg-green-500"></div> Inst. Verified</span>
                <span className="flex items-center gap-1"><div className="w-2.5 h-2.5 rounded bg-primary/30"></div> Self-Reported</span>
             </div>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
             <h3 className="text-lg font-bold text-on-surface dark:text-white mb-6">System Health Alerts</h3>
             <div className="space-y-3">
                <div className="p-3 bg-error-container/30 dark:bg-red-900/10 border border-error/20 dark:border-red-900/30 rounded-xl flex items-start gap-3">
                  <span className="material-symbols-outlined text-error dark:text-red-400 mt-0.5">warning</span>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface dark:text-red-300">Duplicate Profiles Detected (12)</h4>
                    <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">Algorithm found overlapping NIK/Passport data in recent imports.</p>
                  </div>
                  <button className="text-xs font-bold text-error dark:text-red-400 border border-error/30 dark:border-red-800 px-3 py-1.5 rounded-lg hover:bg-error/5 transition ml-auto">Resolve</button>
                </div>
                
                <div className="p-3 bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant dark:text-gray-400 mt-0.5">sync_problem</span>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface dark:text-gray-200">Scopus API Sync Delay (4hr)</h4>
                    <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">Rate limiting reached on Scopus integration endpoint.</p>
                  </div>
                  <button className="text-xs font-bold text-on-surface-variant dark:text-gray-300 border border-outline-variant dark:border-gray-600 px-3 py-1.5 rounded-lg hover:bg-surface-variant dark:hover:bg-gray-700 transition ml-auto">Retry</button>
                </div>
                
                <div className="p-3 bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant dark:text-gray-400 mt-0.5">rule</span>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface dark:text-gray-200">Missing Consent Forms (45)</h4>
                    <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">Alumni from 2018 cohort missing updated PDP consent.</p>
                  </div>
                  <button className="text-xs font-bold text-on-surface-variant dark:text-gray-300 border border-outline-variant dark:border-gray-600 px-3 py-1.5 rounded-lg hover:bg-surface-variant dark:hover:bg-gray-700 transition ml-auto">Send Alert</button>
                </div>
             </div>
           </div>
        </div>

        {/* Data Quality Actions Table */}
        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
           <div className="p-4 sm:p-6 border-b border-outline-variant dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-low dark:bg-gray-800/20">
             <h3 className="font-bold text-on-surface dark:text-white">Data Quality Action Queue</h3>
             <div className="flex gap-2">
               <div className="relative">
                 <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-sm text-on-surface-variant">search</span>
                 <input type="text" placeholder="Search Record ID..." className="pl-8 pr-3 py-1.5 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary dark:text-white w-full sm:w-auto" />
               </div>
               <button className="px-3 py-1.5 border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 rounded-lg text-sm flex items-center gap-1 hover:bg-surface-variant dark:hover:bg-gray-800 transition dark:text-gray-300">
                 <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
               </button>
             </div>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-center border-collapse">
               <thead>
                 <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-lowest dark:bg-[#111827]">
                   <th className="px-4 md:px-6 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Record ID</th>
                   <th className="px-4 md:px-6 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Data Type</th>
                   <th className="px-4 md:px-6 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Issue Type</th>
                   <th className="px-4 md:px-6 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Source</th>
                   <th className="px-4 md:px-6 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-800">
                 {[
                   { id: 'REC-8921', type: 'Alumni Profile', issue: 'Missing University Verif.', source: 'Self-Reported', status: 'Needs Review' },
                   { id: 'REC-8920', type: 'Research Output', issue: 'Possible Duplicate DOI', source: 'Scopus Sync', status: 'Flagged' },
                   { id: 'REC-8919', type: 'Contribution Report', issue: 'Unclear Impact Metric', source: 'Annual Update', status: 'Needs Context' },
                   { id: 'REC-8918', type: 'LinkedIn Profile', issue: 'Pending Staff Approval', source: 'Profile Sync', status: 'Pending' },
                   { id: 'REC-8917', type: 'Regional Project', issue: 'Location Data Ambiguous', source: 'Self-Reported', status: 'Needs Review' }
                 ].map(record => (
                   <tr key={record.id} className="hover:bg-surface-container-lowest/50 dark:hover:bg-gray-800/30 transition-colors">
                     <td className="px-4 md:px-6 py-3 font-data-tabular text-sm font-medium text-primary dark:text-[#60A5FA] cursor-pointer hover:underline">{record.id}</td>
                     <td className="px-4 md:px-6 py-3 text-sm text-on-surface dark:text-gray-300">{record.type}</td>
                     <td className="px-4 md:px-6 py-3 text-sm text-on-surface dark:text-gray-300 flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full overflow-hidden shrink-0 bg-orange-400"></span> 
                       {record.issue}
                     </td>
                     <td className="px-4 md:px-6 py-3 text-xs text-on-surface-variant dark:text-gray-500">{record.source}</td>
                     <td className="px-4 md:px-6 py-3 text-right">
                       <div className="flex items-center justify-end gap-2">
                         <button className="px-3 py-1.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-gray-300 rounded text-xs font-bold hover:bg-surface-variant dark:hover:bg-gray-700 transition">Review</button>
                         <button className="w-7 h-7 flex items-center justify-center border border-outline-variant dark:border-gray-700 text-on-surface-variant dark:text-gray-400 rounded hover:bg-surface-variant dark:hover:bg-gray-700 transition"><span className="material-symbols-outlined text-[16px]">more_horiz</span></button>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
}
