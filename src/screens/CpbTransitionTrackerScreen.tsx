import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';

export default function CpbTransitionTrackerScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        {/* Disclaimer Banner */}
        <div className="bg-surface-container-high dark:bg-gray-800 border border-outline-variant dark:border-gray-700 py-3 px-4 rounded-xl shadow-sm mb-8">
          <div className="flex gap-3 text-xs text-on-surface-variant dark:text-gray-400 items-start md:items-center">
            <span className="material-symbols-outlined text-primary dark:text-[#60A5FA] text-[18px] shrink-0">info</span>
            <p>
              <strong>Disclaimer:</strong> This prototype uses sample data for design demonstration. Official service obligation status, permission status, and compliance records must be verified with LPDP’s official institutional data. Personal-level data should only be displayed with consent or shown in aggregated form.
            </p>
          </div>
        </div>

        <header>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">CPB / Post-Study Transition Tracker</h1>
               <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 mt-2 max-w-3xl">
                 Track recently graduated awardees who are preparing to begin their service contribution after completing their study.
               </p>
             </div>
          </div>
        </header>

        <p className="text-sm text-on-surface dark:text-gray-300 bg-surface-container-low dark:bg-gray-800/50 p-4 rounded-xl border border-outline-variant dark:border-gray-700 max-w-full italic">
          CPB or post-study transition status helps distinguish recently graduated alumni from those who are already in active service or those requiring further verification. This avoids misunderstanding and gives context to alumni who are preparing to return, find work, complete reporting, or begin contribution activities.
        </p>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Recently Graduated</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">2,140</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Plans Submitted</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">1,890</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Job Search Progress</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">945</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Return Prep</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">620</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-b-4 border-b-green-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Plan Approved</h3>
             <p className="text-2xl font-bold font-data-tabular text-green-600 dark:text-green-400">1,450</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-b-4 border-b-orange-400">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Under Review</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">325</p>
           </div>
        </div>

        {/* Transition Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 inline-block w-max mb-3 uppercase">Return Preparation</span>
            <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4 line-clamp-3">Alumni is preparing administrative, travel, or relocation steps after graduation.</p>
            <div className="mt-auto">
              <p className="text-xl font-bold font-data-tabular dark:text-white">29% <span className="text-xs font-normal text-on-surface-variant dark:text-gray-500"> (620)</span></p>
              <div className="flex items-center text-xs text-green-600 dark:text-green-400 font-bold mt-1">
                 <span className="material-symbols-outlined text-[14px]">trending_up</span> 2% this month
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 inline-block w-max mb-3 uppercase">Job Search / Placement</span>
            <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4 line-clamp-3">Alumni is applying for or finalizing employment aligned with contribution goals.</p>
            <div className="mt-auto">
              <p className="text-xl font-bold font-data-tabular dark:text-white">44% <span className="text-xs font-normal text-on-surface-variant dark:text-gray-500"> (945)</span></p>
              <div className="flex items-center text-xs text-on-surface-variant dark:text-gray-500 font-bold mt-1">
                 <span className="material-symbols-outlined text-[14px]">horizontal_rule</span> stable
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400 inline-block w-max mb-3 uppercase">Contribution Planning</span>
            <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4 line-clamp-3">Alumni is preparing a service, research, teaching, entrepreneurship, or community contribution plan.</p>
            <div className="mt-auto">
              <p className="text-xl font-bold font-data-tabular dark:text-white">15% <span className="text-xs font-normal text-on-surface-variant dark:text-gray-500"> (320)</span></p>
            </div>
          </div>
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 inline-block w-max mb-3 uppercase">Admin Reporting</span>
            <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4 line-clamp-3">Alumni is completing required LPDP administrative reporting or documentation.</p>
            <div className="mt-auto">
              <p className="text-xl font-bold font-data-tabular dark:text-white">12% <span className="text-xs font-normal text-on-surface-variant dark:text-gray-500"> (255)</span></p>
            </div>
          </div>
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col border-2 border-green-500/20 shadow-sm">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 inline-block w-max mb-3 uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[12px]">check_circle</span> Transition Completed</span>
            <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4 line-clamp-3">Alumni has successfully moved into active service status. (Monthly flow)</p>
            <div className="mt-auto">
              <p className="text-xl font-bold font-data-tabular dark:text-green-400 text-green-600">+340</p>
            </div>
          </div>
        </div>

        {/* CPB Data Table */}
        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
           <div className="p-4 border-b border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
             <h3 className="font-bold text-on-surface dark:text-white">CPB Transition Records</h3>
             <div className="flex gap-2">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search (type 'noresult')..." 
                  className="px-3 py-1.5 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg text-sm" 
                />
                <button className="px-3 py-1.5 border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 rounded-lg text-sm flex items-center gap-1 hover:bg-surface-variant dark:hover:bg-gray-800 transition dark:text-gray-300">
                 <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
               </button>
             </div>
           </div>
           
           {searchQuery === 'noresult' ? (
             <EmptyState 
               icon="pending_actions"
               title="No Transition Plan Found"
               message="No recently graduated alumni matching your search criteria have submitted a transition plan yet."
               suggestions={[
                 "Check if the targeted awardees have recently graduated",
                 "Verify the search terms or filters used",
                 "Some transition plans might still be in draft mode by the alumni"
               ]}
               primaryAction={{ label: 'Clear Filters', onClick: () => setSearchQuery('') }}
               note="Alumni typically have up to 90 days post-graduation to submit their initial transition plan."
             />
           ) : (
           <div className="overflow-x-auto">
             <table className="w-full text-center border-collapse min-w-[900px]">
               <thead>
                 <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-lowest dark:bg-[#111827]">
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Profile ID / Name</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider text-center">Grad.</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider text-center">Req. Service</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Location</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Transition Status</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Expected Start</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Verification</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-800 text-sm">
                 <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors">
                   <td className="px-4 py-3">
                     <p className="font-bold text-on-surface dark:text-gray-200">Budi S.</p>
                     <p className="text-[11px] text-on-surface-variant dark:text-gray-500 font-data-tabular">ID: CPB-8832</p>
                   </td>
                   <td className="px-4 py-3 text-center text-on-surface dark:text-gray-300">2024</td>
                   <td className="px-4 py-3 text-center text-on-surface dark:text-gray-300 font-data-tabular">5 Yrs</td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300">Jakarta</td>
                   <td className="px-4 py-3">
                     <span className="text-[10px] font-bold px-2 py-1 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 uppercase">Job Search</span>
                   </td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300">Sep 2024</td>
                   <td className="px-4 py-3"><span className="text-[11px] text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 flex items-center w-max rounded py-0.5 border border-orange-200 dark:border-orange-800">Under Review</span></td>
                   <td className="px-4 py-3 text-right">
                     <button className="text-primary dark:text-[#60A5FA] font-bold text-xs hover:underline">View</button>
                   </td>
                 </tr>
                 <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors">
                   <td className="px-4 py-3">
                     <p className="font-bold text-on-surface dark:text-gray-200">Siti A.</p>
                     <p className="text-[11px] text-on-surface-variant dark:text-gray-500 font-data-tabular">ID: CPB-8833</p>
                   </td>
                   <td className="px-4 py-3 text-center text-on-surface dark:text-gray-300">2024</td>
                   <td className="px-4 py-3 text-center text-on-surface dark:text-gray-300 font-data-tabular">7 Yrs</td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300">Yogyakarta</td>
                   <td className="px-4 py-3">
                     <span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 uppercase">Return Prep</span>
                   </td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300">Oct 2024</td>
                   <td className="px-4 py-3"><span className="text-[11px] text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 flex items-center w-max rounded py-0.5 border border-green-200 dark:border-green-800">Verified Plan</span></td>
                   <td className="px-4 py-3 text-right">
                     <button className="text-primary dark:text-[#60A5FA] font-bold text-xs hover:underline">View</button>
                   </td>
                 </tr>
                 <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors">
                   <td className="px-4 py-3">
                     <p className="font-bold text-on-surface dark:text-gray-200">Rahman K.</p>
                     <p className="text-[11px] text-on-surface-variant dark:text-gray-500 font-data-tabular">ID: CPB-8834</p>
                   </td>
                   <td className="px-4 py-3 text-center text-on-surface dark:text-gray-300">2023</td>
                   <td className="px-4 py-3 text-center text-on-surface dark:text-gray-300 font-data-tabular">5 Yrs</td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300">Surabaya</td>
                   <td className="px-4 py-3">
                     <span className="text-[10px] font-bold px-2 py-1 rounded bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 uppercase">Admin Reporting</span>
                   </td>
                   <td className="px-4 py-3 text-error dark:text-red-400 font-medium">Overdue</td>
                   <td className="px-4 py-3"><span className="text-[11px] text-error dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 flex items-center w-max rounded py-0.5 border border-red-200 dark:border-red-800">Needs Clarification</span></td>
                   <td className="px-4 py-3 text-right">
                     <button className="text-primary dark:text-[#60A5FA] font-bold text-xs hover:underline">View</button>
                   </td>
                 </tr>
               </tbody>
             </table>
           </div>
           )}
        </div>

      </div>
    </div>
  );
}

