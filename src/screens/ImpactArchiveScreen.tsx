import React from 'react';

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function ImpactArchiveScreen({ onNavigate }: Props) {
  const archives = [
    { title: 'National Stunting Policy Brief 2024', author: 'S. Maya', type: 'Policy Brief', sector: 'Health Policy', year: '2024', verified: true, access: 'Public PDF' },
    { title: 'Perovskite Panel Performance Dataset (East Java)', author: 'R. Adi', type: 'Dataset', sector: 'Green Energy', year: '2023', verified: true, access: 'Open Data / CSV' },
    { title: 'Digital Literacy Curriculum Blueprint', author: 'Budi H.', type: 'Training Material', sector: 'Education', year: '2025', verified: false, access: 'Public PDF' },
    { title: 'Waste Management Pilot Report - Bandung', author: 'Team Jabar', type: 'Community Project', sector: 'Environment', year: '2024', verified: true, access: 'Public Link' },
  ];

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between md:items-end gap-6 border-b border-outline-variant dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-3">Impact Archive</h1>
            <p className="text-base text-on-surface-variant dark:text-gray-400 max-w-3xl leading-relaxed">
               Browse public documents, outputs, reports, and evidence from alumni and awardee contributions that have been made available for open access.
            </p>
          </div>
        </header>

        {/* Filters */}
        <div className="bg-surface-container-low dark:bg-[#111827] rounded-2xl p-4 border border-outline-variant dark:border-gray-800 shadow-sm flex flex-col md:flex-row gap-4 items-center">
           <div className="flex-1 w-full relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-gray-500">search</span>
              <input type="text" placeholder="Search archives by title, author, sector, or keyword..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-on-surface dark:text-white" />
           </div>
           
           <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar shrink-0">
             <select className="px-3 py-2.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl text-sm font-medium text-on-surface-variant dark:text-gray-300">
               <option>Document Type</option>
               <option>Policy Brief</option>
               <option>Dataset</option>
               <option>Training Material</option>
             </select>
             <select className="px-3 py-2.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl text-sm font-medium text-on-surface-variant dark:text-gray-300">
               <option>Year</option>
               <option>2025</option>
               <option>2024</option>
               <option>2023</option>
             </select>
           </div>
        </div>

        {/* Grid List */}
        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
           <div className="overflow-x-auto">
             <table className="w-full text-center border-collapse min-w-[1000px]">
               <thead>
                 <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/50">
                   <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Document Title</th>
                   <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Author / ID</th>
                   <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Type / Sector</th>
                   <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Verification</th>
                   <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider text-right">Access</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-800 text-sm">
                 {archives.map((a, i) => (
                   <tr key={i} className="hover:bg-surface-container-low dark:hover:bg-gray-800/30 transition-colors group">
                     <td className="px-6 py-4">
                        <div className="flex items-start gap-3">
                          <span className={`material-symbols-outlined text-[24px] mt-0.5 ${a.type === 'Dataset' ? 'text-green-500' : 'text-primary dark:text-blue-400'}`}>
                            {a.type === 'Dataset' ? 'dataset' : 'description'}
                          </span>
                          <div>
                            <p className="font-bold text-on-surface dark:text-gray-200 line-clamp-1">{a.title}</p>
                            <p className="text-xs text-on-surface-variant dark:text-gray-500">{a.year}</p>
                          </div>
                        </div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="font-medium text-on-surface dark:text-gray-300">{a.author}</span>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300">{a.type}</p>
                       <p className="text-xs text-on-surface-variant dark:text-gray-500">{a.sector}</p>
                     </td>
                     <td className="px-6 py-4">
                       {a.verified ? (
                         <span className="text-[11px] font-bold text-green-600 dark:text-green-400 uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">verified</span> Verified</span>
                       ) : (
                         <span className="text-[11px] font-bold text-on-surface-variant dark:text-gray-500 uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">pending</span> Under Review</span>
                       )}
                     </td>
                     <td className="px-6 py-4 text-right">
                       <div className="flex items-center justify-end gap-2">
                         <span className="text-xs font-bold px-2 py-1 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded text-on-surface-variant dark:text-gray-300 mr-2">{a.access}</span>
                         <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                           <button className="w-8 h-8 rounded-full border border-outline-variant dark:border-gray-600 hover:bg-surface-variant dark:hover:bg-gray-700 hover:text-primary dark:hover:text-blue-400 flex items-center justify-center text-on-surface-variant dark:text-gray-400" title="Cite">
                             <span className="material-symbols-outlined text-[16px]">format_quote</span>
                           </button>
                           <button className="w-8 h-8 rounded-full border border-outline-variant dark:border-gray-600 hover:bg-surface-variant dark:hover:bg-gray-700 hover:text-primary dark:hover:text-blue-400 flex items-center justify-center text-on-surface-variant dark:text-gray-400" title="Download">
                             <span className="material-symbols-outlined text-[16px]">download</span>
                           </button>
                         </div>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
           <div className="p-4 border-t border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/30 flex items-center justify-between text-sm text-on-surface-variant dark:text-gray-400">
              <p>Showing 4 of 8,421 public archives</p>
              <button className="text-primary dark:text-blue-400 font-bold hover:underline">View All</button>
           </div>
        </div>

      </div>
    </div>
  );
}
