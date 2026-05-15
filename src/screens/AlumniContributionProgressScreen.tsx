import React, { useState, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { alumniDataList, awardeeDataList } from '../data/mockProgressData';

export default function AlumniContributionProgressScreen({ onNavigate, isSection }: { onNavigate: (s: string) => void, isSection?: boolean }) {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [activeTab, setActiveTab] = useState('All');
  const [selectedAlumnus, setSelectedAlumnus] = useState<any | null>(null);
  
  // Combine all items to create a unified live feed / table
  const allDataList = useMemo(() => {
    const combined = [...alumniDataList, ...awardeeDataList];
    // Shuffle the combined data predictably by their index to simulate a feed
    return combined.sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const filters = [
    { id: 'year', label: t('filter.graduationYear'), items: ['2024', '2023', '2022', '2021'] },
    { id: 'sector', label: t('filter.sector'), items: ['Public Policy', 'Education', 'Technology', 'Health'] },
    { id: 'location', label: t('filter.location'), items: ['Indonesia', 'United Kingdom', 'USA', 'Australia'] },
  ];

  const statusTabs = [
    { id: 'All', label: isEn ? 'All Records' : 'Semua Data' },
    { id: 'Alumni', label: isEn ? 'Alumni' : 'Alumni' },
    { id: 'Awardee', label: isEn ? 'Awardee' : 'Awardee' },
    { id: 'Active', label: t('status.active') },
    { id: 'Completed', label: t('status.completed') },
    { id: 'Transition', label: t('status.transition') },
    { id: 'Overseas', label: t('status.overseas') },
  ];

  const [displayedItemCount, setDisplayedItemCount] = useState(15);

  const displayedData = useMemo(() => {
    let sourceData = allDataList;
    if (activeTab !== 'All') {
      sourceData = sourceData.filter(d => {
        if (activeTab === 'Alumni') return d.role === 'Alumni';
        if (activeTab === 'Awardee') return d.role === 'Awardee';
        if (activeTab === 'Active') return d.statusType === 'active';
        if (activeTab === 'Completed') return d.statusType === 'completed';
        if (activeTab === 'Transition') return d.statusType === 'transition';
        if (activeTab === 'Overseas') return d.statusType === 'overseas';
        return true;
      });
    }
    return sourceData;
  }, [allDataList, activeTab]);

  const pagedData = displayedData.slice(0, displayedItemCount);

  return (
    <div className={`${isSection ? 'bg-transparent py-12' : 'min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] p-4 md:p-8 text-on-surface'}`} id="alumni-progress">
      <div className="max-w-[1440px] mx-auto">
        {/* Breadcrumbs */}
        {!isSection && (
        <nav className="flex items-center gap-2 text-xs font-medium text-on-surface-variant dark:text-gray-400 mb-6">
          <button onClick={() => onNavigate('landing')} className="hover:text-primary dark:hover:text-white transition">Home</button>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <button onClick={() => onNavigate('public-transparency-hub')} className="hover:text-primary dark:hover:text-white transition">Public Hub</button>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface dark:text-gray-200">{t('public.alumniProgressTitle')}</span>
        </nav>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-[#E55A10] mb-4 tracking-tight">
              {isEn ? 'Unified Progress & Transparency Feed' : 'Umpan Kemajuan & Transparansi Terpadu'}
            </h1>
            <p className="text-lg text-on-surface-variant dark:text-gray-400 leading-relaxed">
               {isEn ? 'Monitor the academic progress of current scholars and the real-world impact of alumni in one unified tracking table. Ensuring public transparency across all stages.' : 'Pantau kemajuan akademik penerima beasiswa dan dampak nyata alumni dalam satu tabel pelacakan terpadu. Memastikan transparansi publik di setiap tahap.'}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-2xl px-6 py-4 flex items-center gap-3 shadow-sm self-start">
             <span className="material-symbols-outlined text-[#1E293B] dark:text-white text-[24px]">public</span>
             <span className="font-bold text-[#1E293B] dark:text-white whitespace-nowrap">{t('public.aggregatedView')}</span>
          </div>
        </div>

        {/* Filters Row */}
        <div className="bg-white dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-4 mb-6 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
           <div className="flex flex-wrap items-center gap-6">
             <div className="flex items-center gap-2 text-on-surface-variant dark:text-gray-400 font-bold border-r border-outline-variant dark:border-gray-700 pr-6">
                <span className="material-symbols-outlined text-[20px]">filter_list</span>
                <span className="text-sm">Filters:</span>
             </div>
             
             {filters.map(filter => (
               <div key={filter.id} className="relative group">
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-variant dark:hover:bg-gray-800 transition">
                     <span className="text-sm text-on-surface dark:text-white">{filter.label}</span>
                     <span className="material-symbols-outlined text-[18px]">expand_more</span>
                  </button>
               </div>
             ))}
           </div>
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {statusTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm ${
                activeTab === tab.id 
                  ? 'bg-[#E55A10] text-white ring-4 ring-[#E55A10]/10' 
                  : 'bg-white dark:bg-[#1E293B] text-on-surface-variant dark:text-gray-400 border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Unified Table */}
        <div className="bg-white dark:bg-[#1E293B] rounded-[32px] border border-outline-variant dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-surface-variant/50 dark:bg-gray-800/50 border-b border-outline-variant dark:border-gray-700 text-[11px] font-black uppercase tracking-widest text-on-surface-variant dark:text-gray-400 text-center">
                  <th className="p-4 text-center">Name & Role</th>
                  <th className="p-4">Life Story Map (PK)</th>
                  <th className="p-4">Focus Sector / Location</th>
                  <th className="p-4">Activity / Form</th>
                  <th className="p-4">Progress / Timeline</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant dark:divide-gray-700">
                {pagedData.map(item => (
                  <tr key={item.id} className="hover:bg-surface-variant/30 dark:hover:bg-gray-800/30 transition-colors group text-center">
                    <td className="p-4 max-w-[280px]">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <div className={`w-12 h-12 rounded-full font-bold text-lg flex items-center justify-center shrink-0 ${item.role === 'Alumni' ? 'bg-orange-100 text-[#E55A10] dark:bg-orange-900/30 dark:text-orange-400' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                          {item.initials}
                        </div>
                        <div className="text-center flex-1 min-w-0">
                          <p className="font-bold text-base text-on-surface dark:text-white flex items-center justify-center gap-1">
                            <span className="truncate">{item.name}</span>
                            <span className="material-symbols-outlined text-[14px] text-green-500 shrink-0" title="Verified">verified</span>
                          </p>
                          <p className="text-xs font-semibold text-on-surface-variant dark:text-gray-400 mt-0.5">{item.role}</p>
                          <div className="mt-2 text-[11px] leading-tight text-on-surface-variant dark:text-gray-400 bg-surface-container-low dark:bg-gray-800/50 p-2 rounded-lg">
                             <p className="font-bold text-on-surface dark:text-gray-300">{item.degree} in {item.major}</p>
                             <p className="mt-0.5 truncate" title={item.university}>{item.university}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {item.lifeStoryMapUrl ? (
                         <a href={item.lifeStoryMapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex flex-col items-center justify-center gap-1 px-3 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl shadow-sm text-[10px] font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition group/pdf">
                            <span className="material-symbols-outlined text-[20px] group-hover/pdf:scale-110 transition-transform">picture_as_pdf</span>
                            View PDF
                         </a>
                      ) : (
                         <span className="text-xs text-on-surface-variant dark:text-gray-500 italic">Not available</span>
                      )}
                    </td>
                    <td className="p-4">
                      <p className="font-bold text-sm text-on-surface dark:text-gray-200">{item.sector}</p>
                      <p className="text-xs text-on-surface-variant dark:text-gray-500 mt-0.5">{item.location}</p>
                    </td>
                    <td className="p-4 max-w-[280px]">
                      <p className="text-sm text-on-surface dark:text-gray-300 line-clamp-3 text-center" title={item.form}>{item.form}</p>
                    </td>
                    <td className="p-4 min-w-[200px]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-on-surface dark:text-gray-300">{item.runningYear}</span>
                        <span className="text-[10px] font-bold text-on-surface-variant dark:text-gray-500">{item.percent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div 
                           className={`h-full transition-all duration-1000 ${item.statusType === 'completed' ? 'bg-green-500' : item.statusType === 'active' ? 'bg-[#E55A10]' : item.statusType === 'transition' ? 'bg-gray-400' : 'bg-purple-500'}`} 
                           style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                       <div className={`inline-flex px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-center ${
                           item.statusType === 'active' ? (item.role === 'Alumni' ? 'bg-[#FFF2EB] text-[#E55A10] dark:bg-orange-900/30 dark:text-orange-400' : 'bg-[#EBF5FF] text-[#0066CC] dark:bg-blue-900/30 dark:text-blue-400') : 
                           item.statusType === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                           item.statusType === 'transition' ? 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300' :
                           'bg-[#F5EBFF] text-[#8A3FFC] dark:bg-purple-900/30 dark:text-purple-400'
                         }`}>
                          {item.status}
                       </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => alert(isEn ? 'Connection request sent! They will be notified via email for collaboration.' : 'Permintaan koneksi terkirim! Mereka akan diberitahu melalui email untuk kolaborasi.')}
                          className="px-3 py-1.5 rounded-lg bg-surface dark:bg-[#0F172A] border border-outline-variant dark:border-gray-700 flex items-center gap-1.5 text-xs font-bold text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-white hover:border-primary transition group-hover:border-primary group-hover:text-primary dark:group-hover:text-white"
                        >
                          <span className="material-symbols-outlined text-[16px]">handshake</span>
                          {isEn ? 'Connect' : 'Koneksi'}
                        </button>
                        <button 
                          onClick={() => setSelectedAlumnus(item)}
                          className="w-10 h-10 rounded-full bg-surface dark:bg-[#0F172A] border border-outline-variant dark:border-gray-700 flex items-center justify-center text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-white hover:border-primary transition group-hover:bg-primary group-hover:text-white group-hover:border-primary"
                        >
                          <span className="material-symbols-outlined text-[18px]">visibility</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pagedData.length === 0 && (
             <div className="p-12 text-center text-on-surface-variant dark:text-gray-500">
                {isEn ? 'No records match the selected filters.' : 'Tidak ada data yang sesuai dengan filter.'}
             </div>
          )}
        </div>

        {displayedData.length > displayedItemCount && (
          <div className="mt-12 flex justify-center">
             <button 
               onClick={() => setDisplayedItemCount(prev => prev + 15)}
               className="px-8 py-3 bg-white dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-full text-sm font-bold text-on-surface dark:text-white shadow-sm hover:shadow-md transition flex items-center gap-2"
             >
               <span className="material-symbols-outlined">expand_more</span>
               {isEn ? 'Load More Data' : 'Muat Lebih Banyak'}
             </button>
          </div>
        )}

        {/* Ethics Note */}
        <div className="mt-16 bg-white dark:bg-[#1E293B] border-l-4 border-[#E55A10] p-8 rounded-r-3xl shadow-sm">
           <h3 className="text-xl font-bold text-on-surface dark:text-white mb-4">Data Ethics & Transparency Policy</h3>
           <p className="text-on-surface-variant dark:text-gray-400 leading-relaxed">
             This public portal balances transparency with personal privacy. Individual contribution records are shown only for alumni and awardees who have provided explicit consent. All data is verified by LPDP administrators to ensure accuracy. If you are an alumnus and wish to update your privacy settings, please log in to your personal dashboard.
           </p>
        </div>
      </div>

      {/* Contribution Details Modal */}
      {selectedAlumnus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setSelectedAlumnus(null)}>
          <div 
            className="bg-white dark:bg-[#1E293B] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 dark:bg-[#1E293B]/95 backdrop-blur-sm border-b border-outline-variant dark:border-gray-800 p-6 flex flex-col items-center justify-center z-10 text-center relative">
               <button 
                 onClick={() => setSelectedAlumnus(null)}
                 className="absolute right-6 top-6 w-10 h-10 flex items-center justify-center rounded-full bg-surface hover:bg-surface-variant dark:bg-gray-800 dark:hover:bg-gray-700 text-on-surface-variant dark:text-gray-400 transition"
               >
                 <span className="material-symbols-outlined">close</span>
               </button>
               <div>
                 <h3 className="text-xl font-bold text-on-surface dark:text-white flex items-center justify-center gap-2">
                   {selectedAlumnus.name}
                   <span className="material-symbols-outlined text-[18px] text-green-500">verified</span>
                 </h3>
                 <p className="text-sm font-bold text-on-surface-variant dark:text-gray-400 mt-1">{selectedAlumnus.role} • {selectedAlumnus.sector}</p>
                 <div className="mt-3 space-y-1 bg-surface-variant/30 px-4 py-2 rounded-xl">
                   <p className="text-sm text-on-surface dark:text-gray-300 font-medium flex-wrap flex items-center justify-center gap-1.5 leading-snug">
                     <span className="material-symbols-outlined text-[16px]">school</span>
                     {selectedAlumnus.degree} in {selectedAlumnus.major} at {selectedAlumnus.university}
                   </p>
                   {selectedAlumnus.lifeStoryMapUrl && (
                     <a href={selectedAlumnus.lifeStoryMapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1 mt-2 px-2.5 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-md text-xs font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition">
                        <span className="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                        View Life Story Map (Persiapan Keberangkatan)
                     </a>
                   )}
                 </div>
               </div>
            </div>
            
            {/* Modal Body: Timeline */}
            <div className="p-6 md:p-8">
               <h4 className="text-xs font-bold uppercase tracking-widest text-[#E55A10] mb-6 border-b border-outline-variant dark:border-gray-800 pb-2">
                 {selectedAlumnus.role === 'Alumni' ? 'Contribution History' : 'Study Progress History'}
               </h4>
               
               <div className="space-y-6">
                 {selectedAlumnus.timeline?.map((item: any, idx: number) => (
                   <div key={idx} className="flex gap-4">
                     {/* Timeline Marker */}
                     <div className="flex flex-col items-center">
                       <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                         item.isCompleted 
                           ? (selectedAlumnus.role === 'Alumni' ? 'bg-[#E55A10] text-white shadow-sm' : 'bg-blue-600 text-white shadow-sm')
                           : 'bg-white border-2 border-dashed border-outline-variant dark:border-gray-600 dark:bg-gray-800 text-on-surface-variant dark:text-gray-500'
                       }`}>
                         {idx + 1}
                       </div>
                       {idx < selectedAlumnus.timeline.length - 1 && (
                         <div className={`w-0.5 h-full min-h-[30px] my-1 ${item.isCompleted ? (selectedAlumnus.role === 'Alumni' ? 'bg-[#E55A10]/30' : 'bg-blue-600/30') : 'bg-outline-variant dark:bg-gray-700 border-dashed border-l-2'}`}></div>
                       )}
                     </div>
                     
                     {/* Timeline Content */}
                     <div className="pb-4 pt-1 w-full pr-4">
                       <p className={`text-sm font-bold mb-1 ${item.isCompleted ? 'text-on-surface dark:text-white' : 'text-on-surface-variant dark:text-gray-400'}`}>
                         {item.year}
                       </p>
                       <p className={`text-sm leading-relaxed mb-4 ${item.isCompleted ? 'text-on-surface-variant dark:text-gray-300' : 'text-on-surface-variant dark:text-gray-500 italic'}`}>
                         {item.desc}
                       </p>

                       {item.evidenceUrl && (
                          <div className="mb-4 overflow-hidden rounded-xl border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-800 shadow-sm">
                             <img src={item.evidenceUrl} alt="Evidence" className="w-full h-auto object-cover max-h-[220px]" />
                             {item.evidenceTitle && (
                               <div className="p-3 bg-surface-container-low dark:bg-gray-800/80 border-t border-outline-variant dark:border-gray-700">
                                  <p className="text-xs font-medium text-on-surface-variant dark:text-gray-400 flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[14px]">photo_camera</span>
                                    {item.evidenceTitle}
                                  </p>
                               </div>
                             )}
                          </div>
                        )}
                     </div>
                   </div>
                 ))}
               </div>
               
               {/* Verification Note */}
               <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/30 rounded-2xl flex items-start gap-3">
                 <span className="material-symbols-outlined text-green-600 dark:text-green-500 text-[20px]">verified</span>
                 <div>
                   <p className="text-sm font-bold text-green-800 dark:text-green-400">Officially Verified</p>
                   <p className="text-xs text-green-700 dark:text-green-500 mt-1">This timeline has been reviewed and verified by LPDP Administration based on internal reports and evidence.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
