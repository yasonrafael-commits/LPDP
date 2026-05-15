import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ServiceOverviewScreen() {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300">
      
      {/* Disclaimer Banner */}
      <div className="bg-surface-container-high dark:bg-gray-800 border-b border-outline-variant dark:border-gray-700 py-3 px-4 md:px-8 shadow-sm">
        <div className="max-w-[1440px] mx-auto flex gap-3 text-xs text-on-surface-variant dark:text-gray-400 items-start md:items-center">
          <span className="material-symbols-outlined text-primary dark:text-[#60A5FA] text-[18px] shrink-0">info</span>
          <p>
            <strong>Disclaimer:</strong> This prototype uses sample data for design demonstration. Official service obligation status, permission status, and compliance records must be verified with LPDP’s official institutional data. Personal-level data should only be displayed with consent or shown in aggregated form.
          </p>
        </div>
      </div>

      <div className="p-4 md:p-8 max-w-[1440px] mx-auto space-y-8">
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">{t('tracker.title')}</h1>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 mt-2 max-w-3xl">
             Track alumni contribution progress based on the applicable official LPDP contribution duration rule.
          </p>
        </header>

        <p className="text-sm text-on-surface dark:text-gray-300 bg-surface-container-low dark:bg-gray-800/50 p-4 rounded-xl border border-outline-variant dark:border-gray-700 max-w-full">
          This tracker helps explain alumni contribution progress after completing LPDP-funded study. The default rule follows a 2N structure, meaning the contribution period is calculated as two times the study duration. The system also supports other policy configurations when applicable, such as 2N+1 for specific or legacy categories.
        </p>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-700 border-l-4 border-l-blue-500">
             <div className="flex justify-between items-start mb-2">
               <h3 className="text-sm font-bold text-on-surface dark:text-gray-200">Active Contribution</h3>
               <span className="material-symbols-outlined text-blue-500 text-[20px]">work</span>
             </div>
             <p className="text-3xl font-bold font-data-tabular text-primary dark:text-white mb-2">18,420</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400">Alumni currently completing their contribution period in Indonesia.</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-700 border-l-4 border-l-green-500">
             <div className="flex justify-between items-start mb-2">
               <h3 className="text-sm font-bold text-on-surface dark:text-gray-200">Completed Contribution Period</h3>
               <span className="material-symbols-outlined text-green-500 text-[20px]">task_alt</span>
             </div>
             <p className="text-3xl font-bold font-data-tabular text-primary dark:text-white mb-2">7,850</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400">Alumni who have completed their required contribution period.</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-700 border-l-4 border-l-orange-400">
             <div className="flex justify-between items-start mb-2">
               <h3 className="text-sm font-bold text-on-surface dark:text-gray-200">CPB / Post-Study Transition</h3>
               <span className="material-symbols-outlined text-orange-400 text-[20px]">transfer_within_a_station</span>
             </div>
             <p className="text-3xl font-bold font-data-tabular text-primary dark:text-white mb-2">2,140</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400">Recently graduated alumni who are in the official transition period before starting contribution.</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-700 border-l-4 border-l-purple-500">
             <div className="flex justify-between items-start mb-2">
               <h3 className="text-sm font-bold text-on-surface dark:text-gray-200">Official Overseas Permission</h3>
               <span className="material-symbols-outlined text-purple-500 text-[20px]">flight_takeoff</span>
             </div>
             <p className="text-3xl font-bold font-data-tabular text-primary dark:text-white mb-2">1,320</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400">Alumni with approved overseas status for further study, postdoctoral work, strategic employment, or international assignment.</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-700 border-l-4 border-l-gray-400">
             <div className="flex justify-between items-start mb-2">
               <h3 className="text-sm font-bold text-on-surface dark:text-gray-200">Under Review</h3>
               <span className="material-symbols-outlined text-gray-400 text-[20px]">pending_actions</span>
             </div>
             <p className="text-3xl font-bold font-data-tabular text-primary dark:text-white mb-2">640</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400">Cases waiting for verification, clarification, or administrative review.</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-5 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-700 border-l-4 border-l-primary dark:border-l-[#60A5FA]">
             <div className="flex justify-between items-start mb-2">
               <h3 className="text-sm font-bold text-on-surface dark:text-gray-200">Verified Contribution Status</h3>
               <span className="material-symbols-outlined text-primary dark:text-[#60A5FA] text-[20px]">verified</span>
             </div>
             <p className="text-3xl font-bold font-data-tabular text-primary dark:text-white mb-2">84%</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400">Percentage of alumni with verified active, completed, or officially approved contribution status.</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           
           {/* What does 2N mean */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm">
             <h2 className="text-xl font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-[24px]">school</span>
               Contribution Rule Explainer
             </h2>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6">
               The default public rule is <strong>2N</strong>, which means the required contribution period is calculated as two times the length of study. Contribution duration follows official LPDP policy and may vary depending on scholarship program, batch, or special category.
             </p>
             
             <div className="bg-primary/5 dark:bg-blue-900/20 border border-primary/20 dark:border-blue-500/20 p-4 rounded-xl text-center mb-6">
               <p className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Default 2N Formula</p>
               <p className="text-lg md:text-xl font-data-tabular font-bold text-primary dark:text-[#60A5FA]">
                 {t('tracker.formula')}
               </p>
             </div>
             
             <div className="space-y-3 mb-6">
               <div className="flex justify-between items-center bg-surface dark:bg-gray-800 p-3 rounded-lg border border-outline-variant dark:border-gray-700">
                 <span className="text-sm text-on-surface dark:text-gray-300">1-year study program</span>
                 <span className="text-sm font-bold font-data-tabular text-primary dark:text-white flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">arrow_forward</span> 2 years contribution</span>
               </div>
               <div className="flex justify-between items-center bg-surface dark:bg-gray-800 p-3 rounded-lg border border-outline-variant dark:border-gray-700">
                 <span className="text-sm text-on-surface dark:text-gray-300">2-year master’s program</span>
                 <span className="text-sm font-bold font-data-tabular text-primary dark:text-white flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">arrow_forward</span> 4 years contribution</span>
               </div>
               <div className="flex justify-between items-center bg-surface dark:bg-gray-800 p-3 rounded-lg border border-outline-variant dark:border-gray-700">
                 <span className="text-sm text-on-surface dark:text-gray-300">3-year doctoral program</span>
                 <span className="text-sm font-bold font-data-tabular text-primary dark:text-white flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">arrow_forward</span> 6 years contribution</span>
               </div>
               <div className="flex justify-between items-center bg-surface dark:bg-gray-800 p-3 rounded-lg border border-outline-variant dark:border-gray-700">
                 <span className="text-sm text-on-surface dark:text-gray-300">4-year doctoral program</span>
                 <span className="text-sm font-bold font-data-tabular text-primary dark:text-white flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">arrow_forward</span> 8 years contribution</span>
               </div>
             </div>
             
             <p className="text-xs text-on-surface-variant dark:text-gray-500 italic bg-surface-container dark:bg-gray-800 p-3 rounded-lg">
               "{t('tracker.ruleNote')}"
             </p>
           </div>

           {/* Service Status Legend */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm">
             <h2 className="text-xl font-bold text-primary dark:text-white mb-6">Contribution Status Legend</h2>
             <div className="space-y-4">
               
               <div className="flex gap-4 items-start">
                 <div className="w-24 shrink-0 mt-0.5">
                   <span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800 uppercase block text-center">Ongoing</span>
                 </div>
                 <div>
                   <h4 className="text-sm font-bold text-on-surface dark:text-white mb-1">Active Contribution</h4>
                   <p className="text-xs text-on-surface-variant dark:text-gray-400">The alumni is currently completing the contribution period through work, public service, research, teaching, entrepreneurship, or other approved contribution pathways in Indonesia.</p>
                 </div>
               </div>

               <div className="flex gap-4 items-start">
                 <div className="w-24 shrink-0 mt-0.5">
                   <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-700 border border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800 uppercase block text-center">Completed</span>
                 </div>
                 <div>
                   <h4 className="text-sm font-bold text-on-surface dark:text-white mb-1">Completed</h4>
                   <p className="text-xs text-on-surface-variant dark:text-gray-400">The alumni has completed the required contribution period.</p>
                 </div>
               </div>

               <div className="flex gap-4 items-start">
                 <div className="w-24 shrink-0 mt-0.5">
                   <span className="text-[10px] font-bold px-2 py-1 rounded bg-orange-100 text-orange-700 border border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800 uppercase block text-center">Transition</span>
                 </div>
                 <div>
                   <h4 className="text-sm font-bold text-on-surface dark:text-white mb-1">CPB / Post-Study Transition</h4>
                   <p className="text-xs text-on-surface-variant dark:text-gray-400">Recently graduated alumni who are in the transition period after completing study and before fully starting their contribution, such as job searching, return preparation, administrative reporting, or return planning.</p>
                 </div>
               </div>

               <div className="flex gap-4 items-start">
                 <div className="w-24 shrink-0 mt-0.5">
                   <span className="text-[10px] font-bold px-2 py-1 rounded bg-purple-100 text-purple-700 border border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800 uppercase block text-center leading-tight">Approved<br/>Overseas</span>
                 </div>
                 <div>
                   <h4 className="text-sm font-bold text-on-surface dark:text-white mb-1">Official Overseas Permission</h4>
                   <p className="text-xs text-on-surface-variant dark:text-gray-400">The alumni is outside Indonesia with official permission or approval, such as further study, postdoctoral research, international organization work, or strategic employment that has been recognized by LPDP.</p>
                 </div>
               </div>

               <div className="flex gap-4 items-start">
                 <div className="w-24 shrink-0 mt-0.5">
                   <span className="text-[10px] font-bold px-2 py-1 rounded bg-gray-100 text-gray-700 border border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 uppercase block text-center">Under Review</span>
                 </div>
                 <div>
                   <h4 className="text-sm font-bold text-on-surface dark:text-white mb-1">Under Review</h4>
                   <p className="text-xs text-on-surface-variant dark:text-gray-400">The status is being verified by the admin team. Under Review means additional verification is needed, not automatic non-compliance.</p>
                 </div>
               </div>
             </div>
           </div>
           
           {/* Official Overseas Permission Context */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm lg:col-span-2">
             <h2 className="text-xl font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-[24px]">public</span>
               Official Overseas Permission Context
             </h2>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6">
                Some alumni may be outside Indonesia during the contribution period with official approval. This may include further study, postdoctoral research, research activity, internship, entrepreneurship, international organization work, or strategic employment, depending on LPDP approval and official documentation.
             </p>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span> Further / Doctoral Study
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span> Postdoctoral Research
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span> International Organization
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span> Strategic Employment
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span> Approved Internship
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span> Temporary Assignment
                </div>
             </div>
             
             <div className="bg-primary/5 dark:bg-blue-900/10 rounded-xl p-4 border border-primary/20 dark:border-blue-500/20">
               <p className="text-xs md:text-sm font-medium text-primary dark:text-[#60A5FA]">
                  <strong>Note: </strong> {t('tracker.overseasNote')}
               </p>
             </div>
           </div>

        </div>
      </div>
    </div>
  );
}
