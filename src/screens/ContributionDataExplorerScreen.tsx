import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function ContributionDataExplorerScreen({ onNavigate }: Props) {
  const [viewMode, setViewMode] = useState('aggregated');
  const [selectedHistory, setSelectedHistory] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filterOptions = [
    { label: 'All Fields', value: 'all' },
    { label: 'Education', value: 'edu' },
    { label: 'Health', value: 'health' },
    { label: 'Technology', value: 'tech' },
    { label: 'Green Energy', value: 'energy' },
  ];

  const renderModal = () => {
    if (!selectedHistory) return null;

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
        <div className="bg-surface dark:bg-gray-900 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-outline-variant dark:border-gray-700">
          <div className="p-6 border-b border-outline-variant dark:border-gray-800 flex justify-between items-start bg-surface-container-low dark:bg-gray-800/50">
            <div>
              <h2 className="text-2xl font-bold text-on-surface dark:text-white">Contribution History Report</h2>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 mt-1">A public summary of study, transition, contribution, collaboration, and verified reports.</p>
            </div>
            <button onClick={() => setSelectedHistory(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-variant dark:hover:bg-gray-700 transition">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <div className="overflow-y-auto p-6 flex-1 bg-surface dark:bg-gray-900">
            <div className="bg-primary/5 dark:bg-blue-500/10 border-l-2 border-primary p-3 rounded-r text-sm text-on-surface-variant dark:text-gray-300 mb-6 flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">security</span>
              <span><strong>Privacy Note:</strong> This history report only shows public-record, consent-based, or aggregated information. Sensitive personal data is hidden.</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-on-surface dark:text-white border-b border-outline-variant dark:border-gray-700 pb-2">Profile Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Name</span> <span className="font-medium text-on-surface dark:text-gray-200">{selectedHistory.name}</span></div>
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Status</span> <span className="font-medium text-on-surface dark:text-gray-200">{selectedHistory.status}</span></div>
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Study Program</span> <span className="font-medium text-on-surface dark:text-gray-200">{selectedHistory.study}</span></div>
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Sector</span> <span className="font-medium text-on-surface dark:text-gray-200">{selectedHistory.sector}</span></div>
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Contribution Progress</span> <span className="font-medium text-on-surface dark:text-gray-200">{selectedHistory.progress}</span></div>
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Location</span> <span className="font-medium text-on-surface dark:text-gray-200">{selectedHistory.location}</span></div>
                  <div className="flex justify-between"><span className="text-on-surface-variant dark:text-gray-400">Verification</span> <span className="font-medium text-green-600 dark:text-green-400">{selectedHistory.verification}</span></div>
                  <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs">
                    <span className="text-gray-500 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">lock</span> Private Details</span>
                    <span className="font-bold text-gray-500">Protected</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4 text-on-surface dark:text-white border-b border-outline-variant dark:border-gray-700 pb-2">Public Consent</h3>
                <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl mb-4">
                   <p className="text-sm text-on-surface-variant dark:text-gray-300 mb-2">
                     This user has opted-in to share their contribution history publicly to support transparency and collaboration.
                   </p>
                </div>
                
                <div className="bg-surface-variant/30 dark:bg-gray-800/30 p-4 rounded-xl border border-outline-variant/30 dark:border-gray-700">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-on-surface dark:text-white mb-2">
                    <span className="material-symbols-outlined text-[16px]">visibility_off</span>
                    Private Information Protected
                  </h4>
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-2">
                    This information is not available in Public Access because it contains private or role-specific data. You can continue viewing aggregated and consent-based public information.
                  </p>
                  <button onClick={() => { setSelectedHistory(null); if (onNavigate) onNavigate('data-ethics'); }} className="text-xs font-bold text-primary dark:text-blue-400 hover:underline">Learn About Data Ethics</button>
                </div>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-4 text-on-surface dark:text-white pb-2">Contribution Timeline</h3>
            <div className="relative border-l-2 border-outline-variant dark:border-gray-700 ml-3 md:ml-4 space-y-6">
               
               <div className="relative pl-6">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-surface dark:bg-gray-900 border-2 border-primary"></div>
                 <div className="text-xs font-bold text-primary dark:text-blue-400 mb-1">2020–2022</div>
                 <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl border border-outline-variant dark:border-gray-700">
                   <div className="flex justify-between items-start mb-1">
                     <h4 className="font-bold text-on-surface dark:text-white">Study Period</h4>
                     <span className="text-[10px] px-2 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 uppercase font-bold">Study Completed</span>
                   </div>
                   <p className="text-sm text-on-surface-variant dark:text-gray-400">Master's in Public Health at University of Melbourne.</p>
                 </div>
               </div>

               <div className="relative pl-6">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-surface dark:bg-gray-900 border-2 border-[#EAB308]"></div>
                 <div className="text-xs font-bold text-[#EAB308] mb-1">January 2023</div>
                 <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl border border-outline-variant dark:border-gray-700">
                   <div className="flex justify-between items-start mb-1">
                     <h4 className="font-bold text-on-surface dark:text-white">Graduation and CPB Transition</h4>
                     <span className="text-[10px] px-2 py-0.5 rounded bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 uppercase font-bold">CPB Transition</span>
                   </div>
                   <p className="text-sm text-on-surface-variant dark:text-gray-400">Reported graduation and entered post-study transition period.</p>
                 </div>
               </div>

               <div className="relative pl-6">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-surface dark:bg-gray-900 border-2 border-green-500"></div>
                 <div className="text-xs font-bold text-green-600 dark:text-green-400 mb-1">March 2023 - Present</div>
                 <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl border border-green-200 dark:border-green-800/30">
                   <div className="flex justify-between items-start mb-1">
                     <h4 className="font-bold text-on-surface dark:text-white">Active Service</h4>
                     <span className="text-[10px] px-2 py-0.5 rounded bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 uppercase font-bold">Verified</span>
                   </div>
                   <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-3">Started working in Indonesia's public health sector. Stunting intervention project.</p>
                 </div>
               </div>

            </div>
          </div>

          <div className="p-4 border-t border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/50 flex flex-wrap gap-3 justify-end">
             <button className="px-4 py-2 text-sm font-bold border border-outline-variant dark:border-gray-600 rounded-lg text-on-surface-variant dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-700 flex items-center gap-2">
               <span className="material-symbols-outlined text-[18px]">download</span> Download Timeline PDF
             </button>
             <button onClick={() => onNavigate && onNavigate('research-explorer')} className="px-4 py-2 text-sm font-bold border border-outline-variant dark:border-gray-600 rounded-lg text-on-surface-variant dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-700 flex items-center gap-2">
               <span className="material-symbols-outlined text-[18px]">science</span> View Research Output
             </button>
             <button onClick={() => onNavigate && onNavigate('collaboration-hub')} className="px-4 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary/90 flex items-center gap-2 shadow-sm">
               <span className="material-symbols-outlined text-[18px]">handshake</span> Request Collaboration
             </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between md:items-end gap-6 border-b border-outline-variant dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-3">Contribution Data Explorer</h1>
            <p className="text-base text-on-surface-variant dark:text-gray-400 max-w-3xl leading-relaxed">
               Search and filter public contribution histories by name/initials, sector, region, thesis topic, graduation year, contribution status, collaboration status, and verification status.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
             <button className="flex items-center gap-2 px-4 py-2 bg-surface text-on-surface border border-outline-variant rounded-full text-sm font-bold hover:bg-surface-variant dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-700 transition">
               <span className="material-symbols-outlined text-[18px]">download</span>
               Export Open Data
             </button>
          </div>
        </header>

        {/* View Mode Toggle */}
        <div className="flex flex-wrap gap-2">
          {['aggregated', 'public_records', 'collaboration', 'research'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${viewMode === mode ? 'bg-primary text-white border-primary shadow-sm' : 'bg-surface text-on-surface-variant border-outline-variant dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 hover:bg-surface-variant dark:hover:bg-gray-700'}`}
            >
              {mode === 'aggregated' && 'Aggregated View'}
              {mode === 'public_records' && 'Public Records View'}
              {mode === 'collaboration' && 'Collaboration View'}
              {mode === 'research' && 'Research Output View'}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-surface-container-low dark:bg-[#111827] rounded-2xl p-4 border border-outline-variant dark:border-gray-800 shadow-sm space-y-4">
            <div className="flex-1 w-full relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-gray-500">search</span>
              <input 
                type="text" 
                placeholder="Search by name, initials, thesis title, capstone project, sector, region, keyword, or institution..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-on-surface dark:text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
           
           <div className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant dark:border-gray-800">
             <div className="text-xs font-bold uppercase text-on-surface-variant dark:text-gray-500 w-full mb-1">Quick Filters:</div>
             {['Education', 'Health', 'Green Energy', 'Public Policy', 'Technology', 'Social Impact', 'Open for Collaboration', 'Completed Contribution', 'Verified'].map(chip => (
               <button key={chip} onClick={() => setSearchQuery('noresult')} className="px-3 py-1.5 bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                 {chip}
               </button>
             ))}
           </div>
        </div>

        {searchQuery === 'noresult' ? (
          <EmptyState 
            icon="search_off"
            title="No Results Found"
            message="We could not find any records matching your search or selected filters."
            suggestions={[
              "Try a different keyword",
              "Clear all filters",
              "Search by sector, region, graduation year, or contribution type",
              "Return to Public Dashboard"
            ]}
            primaryAction={{ label: 'Clear Filters', onClick: () => setSearchQuery('') }}
            secondaryAction={{ label: 'Back to Dashboard', onClick: () => onNavigate?.('public-value') }}
          />
        ) : viewMode === 'aggregated' ? (
          <div className="bg-surface-container-low p-12 text-center rounded-2xl border border-outline-variant dark:bg-gray-800 dark:border-gray-700">
            <span className="material-symbols-outlined text-4xl text-primary mb-4">pie_chart</span>
            <h3 className="text-xl font-bold dark:text-white mb-2">Aggregated View Mode</h3>
            <p className="text-on-surface-variant max-w-md mx-auto">Showing high-level charts and statistics to protect individual privacy by default. Select "Public Records View" to see individual verified records.</p>
          </div>
        ) : (viewMode === 'public_records' || viewMode === 'collaboration' || viewMode === 'research') ? (
          <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
             <div className="overflow-x-auto">
               <table className="w-full text-center border-collapse min-w-[1200px]">
                 <thead>
                   <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/50">
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Name / Public ID</th>
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Cohort / Status</th>
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Contribution Progress</th>
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Thesis / Capstone</th>
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Sector / Location</th>
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Verification</th>
                     <th className="px-6 py-4 text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Actions</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-outline-variant dark:divide-gray-800 text-sm">
                   
                   <tr className="hover:bg-surface-container-low dark:hover:bg-gray-800/30 transition-colors">
                     <td className="px-6 py-4">
                        <p className="font-bold text-on-surface dark:text-gray-200">Ahmad J.</p>
                        <p className="text-xs text-on-surface-variant dark:text-gray-500 inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Public Profile</p>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300">2020 / Graduated 2022</p>
                       <p className="text-xs text-on-surface-variant dark:text-gray-500">Alumni (2 Yrs / Master's)</p>
                     </td>
                     <td className="px-6 py-4">
                        <span className="text-[11px] font-bold px-2 py-1 rounded bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 uppercase inline-block whitespace-nowrap border border-green-200 dark:border-green-800">
                          5 / 5 Years Completed
                        </span>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300 line-clamp-2">Public Health Policy Response for Rural Communities</p>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300">Health</p>
                       <p className="text-xs text-on-surface-variant dark:text-gray-500">Jakarta, Indonesia</p>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex flex-col gap-1">
                         <span className="text-[11px] font-bold text-green-600 dark:text-green-400 uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">verified</span> Verified</span>
                         <span className="text-xs text-on-surface-variant dark:text-gray-500">Partnered with Gov</span>
                       </div>
                     </td>
                     <td className="px-6 py-4 text-right whitespace-nowrap">
                       <div className="flex flex-wrap gap-2 justify-end max-w-[120px]">
                         <button onClick={() => setSelectedHistory({
                             name: 'Ahmad J.', status: 'Alumni', study: '2 Years / Master\'s', sector: 'Health', progress: '5 / 5 Years Completed', location: 'Jakarta, Indonesia', verification: 'Verified'
                           })} 
                           className="text-xs px-2 py-1 border border-outline-variant dark:border-gray-600 rounded hover:bg-surface-variant dark:hover:bg-gray-700 transition"
                         >View History</button>
                         <button className="text-xs px-2 py-1 border border-outline-variant dark:border-gray-600 rounded hover:bg-surface-variant dark:hover:bg-gray-700 transition">View Abstract</button>
                       </div>
                     </td>
                   </tr>

                   <tr className="hover:bg-surface-container-low dark:hover:bg-gray-800/30 transition-colors">
                     <td className="px-6 py-4">
                        <p className="font-bold text-on-surface dark:text-gray-200">Siti R.</p>
                        <p className="text-xs text-on-surface-variant dark:text-gray-500 inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Public Profile</p>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300">2019 / Graduated 2023</p>
                       <p className="text-xs text-on-surface-variant dark:text-gray-500">Alumni (4 Yrs / Doctoral)</p>
                     </td>
                     <td className="px-6 py-4">
                        <span className="text-[11px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 uppercase inline-block whitespace-nowrap border border-blue-200 dark:border-blue-800">
                          3 / 9 Years Ongoing
                        </span>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300 line-clamp-2">Early Stunting Detection System via Mobile App</p>
                     </td>
                     <td className="px-6 py-4">
                       <p className="font-medium text-on-surface dark:text-gray-300">Health Technology</p>
                       <p className="text-xs text-on-surface-variant dark:text-gray-500">Surabaya, Indonesia</p>
                     </td>
                     <td className="px-6 py-4">
                       <div className="flex flex-col gap-1">
                         <span className="text-[11px] font-bold text-green-600 dark:text-green-400 uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">verified</span> Verified</span>
                         <span className="text-xs text-primary dark:text-blue-400 font-medium">4 Industry Partners</span>
                       </div>
                     </td>
                     <td className="px-6 py-4 text-right whitespace-nowrap">
                       <div className="flex flex-wrap gap-2 justify-end max-w-[120px]">
                         <button onClick={() => setSelectedHistory({
                             name: 'Siti R.', status: 'Alumni', study: '4 Years / Doctoral', sector: 'Health Technology', progress: '3 / 9 Years Ongoing', location: 'Surabaya, Indonesia', verification: 'Verified'
                           })} 
                           className="text-xs px-2 py-1 border border-outline-variant dark:border-gray-600 rounded hover:bg-surface-variant dark:hover:bg-gray-700 transition"
                         >View History</button>
                         <button onClick={() => onNavigate && onNavigate('collaboration-hub')} className="text-xs px-2 py-1 bg-primary text-white font-medium rounded hover:bg-primary/90 transition border border-primary">Collaborate</button>
                       </div>
                     </td>
                   </tr>

                 </tbody>
               </table>
             </div>
             
             {/* Pagination */}
             <div className="p-4 border-t border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/30 flex items-center justify-between text-sm text-on-surface-variant dark:text-gray-400">
                <p>Showing 1 to 2 of 24,591 entries</p>
                <div className="flex gap-1">
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-800 hover:bg-surface-variant transition"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-primary bg-primary/10 text-primary dark:border-blue-500 dark:bg-blue-900/30 dark:text-blue-400 font-bold">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-800 hover:bg-surface-variant transition text-on-surface dark:text-gray-300">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-800 hover:bg-surface-variant transition"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
                </div>
             </div>
          </div>
        ) : null}

      </div>
      {renderModal()}
    </div>
  );
}
