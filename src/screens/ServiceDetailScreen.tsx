import React from 'react';

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function ServiceDetailScreen({ onNavigate }: Props) {
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Breadcrumb & Go Back */}
        <div className="flex items-center gap-2 text-sm text-on-surface-variant dark:text-gray-400">
           <button 
             onClick={() => onNavigate && onNavigate('explorer')}
             className="hover:text-primary dark:hover:text-[#60A5FA] flex items-center gap-1"
           >
             <span className="material-symbols-outlined text-[18px]">arrow_back</span>
             Back to Alumni Directory
           </button>
        </div>

        {/* Profile Header */}
        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 dark:bg-blue-500/10 rounded-bl-full -z-0"></div>
           
           <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-primary/10 dark:bg-gray-800 border-2 border-primary/20 dark:border-gray-700 flex items-center justify-center text-primary dark:text-gray-300 font-bold text-3xl shrink-0 z-10">
              BS
           </div>
           
           <div className="flex-1 z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                 <div>
                   <h1 className="text-2xl md:text-3xl font-bold text-on-surface dark:text-white">Budi Santoso</h1>
                   <p className="text-on-surface-variant dark:text-gray-400 flex items-center gap-2">
                     Alumni Status
                     <span className="w-1 h-1 rounded-full bg-outline-variant dark:bg-gray-600"></span>
                     <span className="text-green-600 dark:text-green-400 flex items-center gap-1 text-sm font-bold">
                       <span className="material-symbols-outlined text-[16px]">verified</span> Verified Record
                     </span>
                   </p>
                 </div>
                 <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                    <span className="text-[12px] font-bold px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800 uppercase flex items-center gap-1.5">
                       <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                       Active Service
                    </span>
                    <p className="text-sm text-on-surface-variant dark:text-gray-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span> Jakarta, Indonesia
                    </p>
                 </div>
              </div>
           </div>
        </div>

        {/* Main Service Card */}
        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-sm">
           <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 gap-4">
             <div>
                <h2 className="text-xl font-bold text-primary dark:text-white mb-2">Contribution Period Progress</h2>
                <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant dark:text-gray-400 bg-surface dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-outline-variant dark:border-gray-700 w-max">
                  <span className="font-data-tabular bg-surface-variant dark:bg-gray-700 px-1.5 rounded text-on-surface dark:text-gray-200">Study: 3 Yrs</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  <span>Formula: 2(3) + 1</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
                  <span className="font-bold text-primary dark:text-blue-400">Total: 7 Yrs Required</span>
                </div>
             </div>
             <div className="text-center md:text-right">
                <p className="text-3xl font-data-tabular font-bold text-on-surface dark:text-white">3 <span className="text-lg text-on-surface-variant dark:text-gray-400 font-normal">/ 7 Years</span></p>
                <p className="text-sm text-green-600 dark:text-green-400 font-bold flex items-center gap-1 justify-start md:justify-end mt-1">
                  <span className="material-symbols-outlined text-[18px]">motion_photos_on</span> 43% Completed
                </p>
             </div>
           </div>

           <div className="w-full bg-surface-container dark:bg-gray-800 rounded-full h-4 overflow-hidden mb-8 shadow-inner relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-10 mix-blend-overlay"></div>
              <div className="bg-primary dark:bg-blue-500 h-full relative" style={{ width: '43%' }}>
                 <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/20"></div>
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-surface dark:bg-gray-800/50 p-4 rounded-xl border border-outline-variant dark:border-gray-700">
                <p className="text-xs text-on-surface-variant dark:text-gray-400 uppercase tracking-wider font-bold mb-1">Study Duration</p>
                <p className="font-data-tabular text-lg font-bold text-on-surface dark:text-gray-200">3 Years</p>
              </div>
              <div className="bg-surface dark:bg-gray-800/50 p-4 rounded-xl border border-outline-variant dark:border-gray-700">
                <p className="text-xs text-on-surface-variant dark:text-gray-400 uppercase tracking-wider font-bold mb-1">Required Contribution</p>
                <p className="font-data-tabular text-lg font-bold text-on-surface dark:text-gray-200">7 Years</p>
              </div>
              <div className="bg-primary/5 dark:bg-blue-900/20 p-4 rounded-xl border border-primary/20 dark:border-blue-500/30">
                <p className="text-xs text-primary dark:text-blue-400 uppercase tracking-wider font-bold mb-1">Completed</p>
                <p className="font-data-tabular text-lg font-bold text-primary dark:text-blue-300">3 Years</p>
              </div>
              <div className="bg-surface dark:bg-gray-800/50 p-4 rounded-xl border border-outline-variant dark:border-gray-700">
                <p className="text-xs text-on-surface-variant dark:text-gray-400 uppercase tracking-wider font-bold mb-1">Remaining</p>
                <p className="font-data-tabular text-lg font-bold text-on-surface dark:text-gray-200">4 Years</p>
              </div>
           </div>

           <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/30 flex items-start gap-3">
             <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 mt-0.5">timer</span>
             <div>
               <h4 className="text-sm font-bold text-blue-900 dark:text-blue-300">Contribution Clock Status: <span className="text-blue-600 dark:text-blue-400">Counting</span></h4>
               <p className="text-xs text-blue-800/70 dark:text-blue-200/70 mt-1">This alumni is currently active in Indonesia and their contribution time is actively counting towards completion.</p>
             </div>
           </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           
           {/* Contribution Summary */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-sm">
             <h3 className="text-lg font-bold text-on-surface dark:text-white mb-6 flex items-center gap-2">
               <span className="material-symbols-outlined text-primary dark:text-blue-400 text-[20px]">assignment</span>
               Contribution Summary
             </h3>
             <ul className="space-y-4">
               <li className="flex flex-col border-b border-outline-variant dark:border-gray-800 pb-3">
                 <span className="text-xs text-on-surface-variant dark:text-gray-500 mb-1">Sector</span>
                 <span className="font-medium text-on-surface dark:text-gray-300">Public Policy & Governance</span>
               </li>
               <li className="flex flex-col border-b border-outline-variant dark:border-gray-800 pb-3">
                 <span className="text-xs text-on-surface-variant dark:text-gray-500 mb-1">Role Category</span>
                 <span className="font-medium text-on-surface dark:text-gray-300">Government / Public Service</span>
               </li>
               <li className="flex flex-col border-b border-outline-variant dark:border-gray-800 pb-3">
                 <span className="text-xs text-on-surface-variant dark:text-gray-500 mb-1">Region</span>
                 <span className="font-medium text-on-surface dark:text-gray-300">DKI Jakarta</span>
               </li>
               <li className="flex flex-col border-b border-outline-variant dark:border-gray-800 pb-3">
                 <span className="text-xs text-on-surface-variant dark:text-gray-500 mb-1">Evidence Status</span>
                 <span className="font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
                   <span className="material-symbols-outlined text-[16px]">task</span> Annual Report Verified (2025)
                 </span>
               </li>
             </ul>
           </div>

           {/* Timeline */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-sm">
             <h3 className="text-lg font-bold text-on-surface dark:text-white mb-6 flex items-center gap-2">
               <span className="material-symbols-outlined text-primary dark:text-blue-400 text-[20px]">history</span>
               Contribution Timeline
             </h3>
             <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-outline-variant dark:before:bg-gray-700">
                
                <div className="relative">
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-surface border-2 border-outline-variant dark:bg-gray-800 dark:border-gray-600 mt-1"></div>
                  <p className="text-xs font-data-tabular text-on-surface-variant dark:text-gray-500 font-bold mb-0.5">Aug 2019</p>
                  <p className="text-sm font-medium text-on-surface dark:text-gray-300">Started Master's Program</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-surface border-2 border-outline-variant dark:bg-gray-800 dark:border-gray-600 mt-1"></div>
                  <p className="text-xs font-data-tabular text-on-surface-variant dark:text-gray-500 font-bold mb-0.5">Jul 2022</p>
                  <p className="text-sm font-medium text-on-surface dark:text-gray-300">Graduated (3 Years)</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-orange-400 border-2 border-orange-100 dark:border-orange-900 mt-1"></div>
                  <p className="text-xs font-data-tabular text-orange-600 dark:text-orange-400 font-bold mb-0.5">Aug 2022</p>
                  <p className="text-sm font-medium text-on-surface dark:text-gray-300">CPB Transition & Return Preparation</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-blue-500 border-2 border-blue-100 dark:border-blue-900 mt-1"></div>
                  <p className="text-xs font-data-tabular text-primary dark:text-blue-400 font-bold mb-0.5">Jan 2023</p>
                  <p className="text-sm font-medium text-on-surface dark:text-gray-300">Active Contribution Started <span className="text-xs text-on-surface-variant font-normal">(Clock begins)</span></p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[32px] w-4 h-4 rounded-full bg-primary dark:bg-blue-500 border-4 border-surface dark:border-gray-900 mt-0.5 flex items-center justify-center shadow-sm">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                  <p className="text-xs font-data-tabular text-primary dark:text-blue-400 font-bold mb-0.5">Current (2026)</p>
                  <p className="text-sm font-medium text-on-surface dark:text-gray-300">Year 3 of 7 Completed</p>
                </div>

                <div className="relative">
                  <div className="absolute -left-[29px] w-3 h-3 rounded-full bg-surface border-2 border-outline-variant/50 dark:bg-gray-800 dark:border-gray-700 mt-1"></div>
                  <p className="text-xs font-data-tabular text-on-surface-variant/70 dark:text-gray-600 font-bold mb-0.5">Est. Jan 2030</p>
                  <p className="text-sm font-medium text-on-surface-variant/70 dark:text-gray-500">Contribution Completion</p>
                </div>

             </div>
           </div>
        </div>

        {/* Ethics & Consent Footer */}
        <div className="bg-surface-container-low dark:bg-gray-800/30 border border-outline-variant dark:border-gray-800 rounded-2xl p-5 md:p-6 text-sm">
          <h4 className="font-bold text-on-surface dark:text-gray-200 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant">lock</span>
            Public Display Consent
          </h4>
          <div className="flex flex-wrap gap-3 mb-4">
             <span className="px-2.5 py-1 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-800 flex items-center gap-1">
               <span className="material-symbols-outlined text-[14px]">done</span> Public Summary Allowed
             </span>
             <span className="px-2.5 py-1 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-800 flex items-center gap-1">
               <span className="material-symbols-outlined text-[14px]">done</span> Contribution Story Visible
             </span>
             <span className="px-2.5 py-1 rounded bg-surface dark:bg-gray-800 text-on-surface-variant dark:text-gray-400 text-xs font-bold border border-outline-variant dark:border-gray-700 flex items-center gap-1">
               <span className="material-symbols-outlined text-[14px]">visibility_off</span> LinkedIn Link Hidden
             </span>
          </div>
          <p className="text-xs text-on-surface-variant dark:text-gray-500 border-t border-outline-variant dark:border-gray-700 pt-4 mt-4 italic">
            This record shows verified or submitted status information for transparency purposes. It should not be interpreted without context.
          </p>
        </div>

      </div>
    </div>
  );
}

