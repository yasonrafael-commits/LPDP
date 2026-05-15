import React from 'react';

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function ResearchExplorerScreen({ onNavigate }: Props) {
  const projects = [
    { id: '1', title: 'Early Stunting Detection System via Mobile App', author: 'S. Maya', level: 'Doctoral', field: 'Public Health / Digital Health', value: 'Supports early detection and community health intervention.', collabStatus: 'Open for Collaboration', verified: true },
    { id: '2', title: 'Optimizing Perovskite-Based Solar Panels for Island Communities', author: 'R. Adi', level: 'Master\'s', field: 'Renewable Energy', value: 'Supports clean energy solutions for remote islands.', collabStatus: 'Research Collaboration in Progress', verified: true },
    { id: '3', title: 'Green Fiscal Policy Analysis in Indonesia', author: 'Laila W.', level: 'Master\'s', field: 'Public Policy', value: 'Policy recommendation for carbon tax implementation.', collabStatus: 'Not Open for Collaboration', verified: false },
  ];

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between md:items-end gap-6 border-b border-outline-variant dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-3">Research & Capstone Explorer</h1>
            <p className="text-base text-on-surface-variant dark:text-gray-400 max-w-3xl leading-relaxed">
               Explore LPDP-funded research, thesis, dissertation, and capstone projects that may contribute to Indonesia's public value, innovation, and development.
            </p>
          </div>
        </header>

        {/* Filters */}
        <div className="bg-surface-container-low dark:bg-[#111827] rounded-2xl p-4 border border-outline-variant dark:border-gray-800 shadow-sm flex flex-col gap-4">
           <div className="flex-1 w-full relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-gray-500">search</span>
              <input type="text" placeholder="Search thesis, capstone, dissertation, keyword, author initials, sector, institution, or region..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-on-surface dark:text-white" />
           </div>
           
           <div className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant dark:border-gray-800">
             <div className="text-xs font-bold uppercase text-on-surface-variant dark:text-gray-500 w-full mb-1">Filter by:</div>
             <select className="px-3 py-1.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg text-sm text-on-surface-variant dark:text-gray-300">
               <option>Research Field</option>
             </select>
             <select className="px-3 py-1.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg text-sm text-on-surface-variant dark:text-gray-300">
               <option>Study Level</option>
             </select>
             <select className="px-3 py-1.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg text-sm text-on-surface-variant dark:text-gray-300">
               <option>Collaboration Status</option>
             </select>
             <select className="px-3 py-1.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg text-sm text-on-surface-variant dark:text-gray-300">
               <option>SDG Category</option>
             </select>
           </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
             <div key={p.id} className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl flex flex-col hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className="p-6 flex-1 flex flex-col">
                 <div className="flex justify-between items-start mb-3 gap-2">
                   <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-blue-400 bg-primary/10 dark:bg-blue-900/30 px-2 py-0.5 rounded">{p.field}</span>
                   {p.verified && <span className="material-symbols-outlined text-[16px] text-green-500" title="Verified Public Record">verified</span>}
                 </div>
                 <h2 className="text-lg font-bold text-on-surface dark:text-white mb-2 leading-tight group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{p.title}</h2>
                 <p className="text-sm font-medium text-on-surface-variant dark:text-gray-400 mb-3 flex items-center gap-2">
                   <span className="material-symbols-outlined text-[16px]">person</span> {p.author} • {p.level}
                 </p>
                 
                 <div className="bg-surface-variant/50 dark:bg-gray-800 p-3 rounded-lg border border-outline-variant/50 dark:border-gray-700 mb-4 mt-auto">
                   <p className="text-[11px] font-bold text-on-surface-variant dark:text-gray-500 uppercase mb-1">Public Value Focus</p>
                   <p className="text-sm text-on-surface dark:text-gray-300">{p.value}</p>
                 </div>

                 <div className="flex items-center gap-2 mb-4">
                   <span className={`w-2 h-2 rounded-full ${p.collabStatus.includes('Open') ? 'bg-green-500' : p.collabStatus.includes('Progress') ? 'bg-[#EAB308]' : 'bg-gray-400'}`}></span>
                   <span className="text-xs font-medium text-on-surface-variant dark:text-gray-400">{p.collabStatus}</span>
                 </div>

               </div>
               
               <div className="p-4 border-t border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/30 flex gap-2 justify-between">
                 <div className="flex gap-2">
                   <button onClick={() => onNavigate && onNavigate(`thesis-detail-${p.id}`)} className="text-sm font-bold text-on-surface-variant dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 transition px-2 py-1 flex items-center gap-1">
                     View Details
                   </button>
                 </div>
                 {p.collabStatus.includes('Open') && (
                   <button onClick={() => onNavigate && onNavigate('collaboration-hub')} className="text-xs px-3 py-1.5 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition flex items-center gap-1 shadow-sm">
                     <span className="material-symbols-outlined text-[14px]">handshake</span> Request
                   </button>
                 )}
               </div>
             </div>
          ))}
        </div>

      </div>
    </div>
  );
}
