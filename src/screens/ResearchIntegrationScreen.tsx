import React, { useState } from 'react';

export default function ResearchIntegrationScreen() {
  const [orcidStatus, setOrcidStatus] = useState('Not Connected');
  const [scopusStatus, setScopusStatus] = useState('Connected');

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Live Research Profile Sync</h1>
          <p className="text-on-surface-variant dark:text-gray-400 mt-1 max-w-2xl">
            Automatically keep your academic outputs updated internally for institutional reports. You control which publications appear on your public Transparency Center profile.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           
           {/* ORCID Card */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#A6CE39]/10 text-[#A6CE39] rounded-xl flex items-center justify-center border border-[#A6CE39]/20 font-bold text-xl drop-shadow-sm">iD</div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full border ${orcidStatus === 'Connected' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'}`}>
                    {orcidStatus}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-on-surface dark:text-white mb-2">ORCID Sync</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6">
                  Connect your ORCID iD to automatically import your research profile, education history, and publications.
                </p>
              </div>
              
              <button 
                onClick={() => setOrcidStatus('Connected')}
                className={`w-full py-2.5 rounded-xl font-bold text-sm transition ${orcidStatus === 'Connected' ? 'bg-surface-variant dark:bg-gray-800 text-on-surface dark:text-gray-300 border border-outline-variant dark:border-gray-700 hover:bg-surface-container dark:hover:bg-gray-700' : 'bg-[#A6CE39] text-white hover:opacity-90 shadow-sm'}`}
              >
                {orcidStatus === 'Connected' ? 'Manage Connection' : 'Connect ORCID'}
              </button>
           </div>

           {/* Scopus Card */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-primary/30 dark:border-blue-500/30 ring-1 ring-primary/5 dark:ring-blue-500/10 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm border border-outline-variant dark:border-gray-700 px-2 overflow-hidden">
                    <span className="font-serif font-black text-on-surface text-xl tracking-tighter text-[#E9711C] dark:text-[#E9711C]">Scopus</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full border ${scopusStatus === 'Connected' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                    {scopusStatus}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-on-surface dark:text-white mb-2">Scopus Author ID</h3>
                <div className="text-sm text-on-surface-variant dark:text-gray-400 mb-6">
                  <p className="mb-2">Automatically sync publications, citation counts, and h-index metrics.</p>
                  {scopusStatus === 'Connected' && (
                    <div className="bg-surface dark:bg-gray-800 p-3 rounded-lg border border-outline-variant dark:border-gray-700 mt-3 inline-block w-full">
                      <div className="text-xs text-on-surface-variant dark:text-gray-400 mb-1">Author ID: <span className="font-data-tabular font-bold text-on-surface dark:text-gray-200">57201948291</span></div>
                      <div className="text-xs text-on-surface-variant dark:text-gray-400">Last Synced: <span className="text-on-surface dark:text-gray-200">Today, 09:42 AM</span></div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-2">
                 {scopusStatus === 'Connected' && (
                   <button className="flex-[2] border border-outline-variant dark:border-gray-700 text-on-surface dark:text-gray-200 bg-surface dark:bg-gray-800 py-2.5 rounded-xl font-bold text-sm hover:bg-surface-variant dark:hover:bg-gray-700 transition flex justify-center items-center gap-1">
                     <span className="material-symbols-outlined text-[16px]">sync</span> Sync Now
                   </button>
                 )}
                 <button 
                  className={`flex-[3] py-2.5 rounded-xl font-bold text-sm transition ${scopusStatus === 'Connected' ? 'bg-primary dark:bg-blue-600 text-white hover:opacity-90' : 'bg-[#E9711C] text-white hover:opacity-90'}`}
                 >
                  Review Imported Data
                 </button>
              </div>
           </div>

        </div>

        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden mt-8 shadow-sm">
           <div className="p-4 sm:p-6 border-b border-outline-variant dark:border-gray-800 flex justify-between items-center bg-surface-container-low dark:bg-gray-800/50">
             <h3 className="font-bold text-on-surface dark:text-white">Recent Publications Synced</h3>
             <button className="text-sm font-bold text-primary dark:text-[#60A5FA] flex items-center gap-1 hover:underline">
               Approve All for Public Profile
             </button>
           </div>
           <div className="divide-y divide-outline-variant dark:border-gray-800 p-0">
              
              <div className="p-4 sm:p-6 flex flex-col md:flex-row gap-4 items-start md:items-center hover:bg-surface-container-lowest transition-colors dark:hover:bg-gray-800/30">
                <div className="flex-1">
                  <h4 className="font-bold text-on-surface dark:text-gray-200 text-sm mb-1 leading-tight">Maternal Health Outcomes in Rural Archipelagos: A System Dynamics Approach</h4>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-2">Lancet Global Health • 2026 • Citations: 12 • DOI: 10.1016/S2214-109X</p>
                  <div className="flex gap-2 items-center text-[10px]">
                    <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border border-orange-200 dark:border-orange-800 px-2 py-0.5 rounded font-bold uppercase">Needs Review</span>
                    <span className="text-on-surface-variant dark:text-gray-500">Source: Scopus</span>
                  </div>
                </div>
                <div className="flex gap-2 w-full md:w-auto shrink-0 mt-3 md:mt-0">
                   <button className="flex-1 md:flex-none px-3 py-1.5 border border-outline-variant dark:border-gray-700 rounded-lg text-xs font-bold text-error dark:text-red-400 hover:bg-error-container dark:hover:bg-red-900/20 transition">Hide</button>
                   <button className="flex-1 md:flex-none px-3 py-1.5 bg-primary dark:bg-blue-600 text-on-primary dark:text-white rounded-lg text-xs font-bold shadow-sm hover:opacity-90 transition">Make Public</button>
                </div>
              </div>

              <div className="p-4 sm:p-6 flex flex-col md:flex-row gap-4 items-start md:items-center hover:bg-surface-container-lowest transition-colors dark:hover:bg-gray-800/30">
                <div className="flex-1">
                  <h4 className="font-bold text-on-surface dark:text-gray-200 text-sm mb-1 leading-tight">Epidemiological Modeling of Endemic Diseases in NTT</h4>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-2">Journal of Public Health Policy • 2024 • Citations: 45 • DOI: 10.1057/s41271</p>
                  <div className="flex gap-2 items-center text-[10px]">
                    <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800 px-2 py-0.5 rounded font-bold uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[10px]">visibility</span> Public</span>
                    <span className="text-on-surface-variant dark:text-gray-500">Source: Scopus</span>
                  </div>
                </div>
                <div className="flex gap-2 w-full md:w-auto shrink-0 mt-3 md:mt-0">
                   <button className="flex-1 md:flex-none px-3 py-1.5 border border-outline-variant dark:border-gray-700 rounded-lg text-xs font-bold text-on-surface-variant dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-800 transition">Manage Visibility</button>
                </div>
              </div>

           </div>
        </div>

        <p className="text-xs text-on-surface-variant dark:text-gray-500 text-center flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-[14px]">lock</span>
          Research sync is optional. You control what appears in the public Transparency Center.
        </p>

      </div>
    </div>
  );
}
