import React from 'react';

export default function AdminServiceVerificationScreen() {
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 flex">
      
      {/* Admin Sidebar (Inner) */}
      <div className="w-64 border-r border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-[#111827] p-4 hidden lg:block shrink-0 h-[calc(100vh-64px)] sticky top-16 overflow-y-auto">
        <h2 className="text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider mb-4 px-2">Verification Queue</h2>
        <nav className="space-y-1">
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-on-surface dark:text-gray-200 bg-surface-variant dark:bg-gray-800 rounded-lg font-bold">
            <span>Overview</span>
          </button>
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-on-surface-variant dark:text-gray-400 hover:bg-surface dark:hover:bg-gray-800/50 rounded-lg transition">
            <span>Service Records</span>
            <span className="bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded-full">12</span>
          </button>
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-on-surface-variant dark:text-gray-400 hover:bg-surface dark:hover:bg-gray-800/50 rounded-lg transition">
            <span>CPB Transition</span>
            <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 text-[10px] font-bold px-2 py-0.5 rounded-full">8</span>
          </button>
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-on-surface-variant dark:text-gray-400 hover:bg-surface dark:hover:bg-gray-800/50 rounded-lg transition">
            <span>Official Permission</span>
            <span className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 text-[10px] font-bold px-2 py-0.5 rounded-full">4</span>
          </button>
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-on-surface-variant dark:text-gray-400 hover:bg-surface dark:hover:bg-gray-800/50 rounded-lg transition">
            <span>Annual Updates</span>
          </button>
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-on-surface-variant dark:text-gray-400 hover:bg-surface dark:hover:bg-gray-800/50 rounded-lg transition">
            <span>Data Issues</span>
            <span className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
          </button>
        </nav>
      </div>

      <div className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
        <div className="max-w-[1200px] mx-auto space-y-8">
          
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Admin Service Verification</h1>
               <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 mt-2 max-w-3xl">
                 Review and verify contribution status updates, transition plans, and official permission requests.
               </p>
             </div>
             <div className="flex gap-2">
               <button className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                  <span className="material-symbols-outlined text-[18px]">sync</span>
                  Sync ERP
               </button>
             </div>
          </header>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
             <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-xl shadow-sm border border-blue-200 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-900/10">
               <h3 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider mb-2">Service Review</h3>
               <p className="text-2xl font-bold font-data-tabular text-blue-700 dark:text-blue-400">12</p>
             </div>
             <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-xl shadow-sm border border-orange-200 dark:border-orange-900/30 bg-orange-50/50 dark:bg-orange-900/10">
               <h3 className="text-xs font-bold text-orange-800 dark:text-orange-300 uppercase tracking-wider mb-2">CPB Pending</h3>
               <p className="text-2xl font-bold font-data-tabular text-orange-700 dark:text-orange-400">8</p>
             </div>
             <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-xl shadow-sm border border-purple-200 dark:border-purple-900/30 bg-purple-50/50 dark:bg-purple-900/10">
               <h3 className="text-xs font-bold text-purple-800 dark:text-purple-300 uppercase tracking-wider mb-2">Perm. Docs</h3>
               <p className="text-2xl font-bold font-data-tabular text-purple-700 dark:text-purple-400">4</p>
             </div>
             <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-xl shadow-sm border border-green-200 dark:border-green-900/30">
               <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Verified Active</h3>
               <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">18,420</p>
             </div>
             <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-xl shadow-sm border border-green-200 dark:border-green-900/30">
               <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Completed</h3>
               <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">7,850</p>
             </div>
             <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-xl shadow-sm border border-red-200 dark:border-red-900/30">
               <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Clarification</h3>
               <p className="text-2xl font-bold font-data-tabular text-error dark:text-red-400">125</p>
             </div>
          </div>

          {/* Verification Table */}
          <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
             <div className="p-4 border-b border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
               <h3 className="font-bold text-on-surface dark:text-white">Priority Verification Queue</h3>
               <div className="flex gap-2">
                  <input type="text" placeholder="Search ID..." className="px-3 py-1.5 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg text-sm" />
               </div>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full text-center border-collapse min-w-[1200px]">
                 <thead>
                   <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-lowest dark:bg-[#111827]">
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Profile ID</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider border-r border-outline-variant dark:border-gray-800">Status Type</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Req. / Comp.</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Submitted Location</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Permission Detail</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Documents</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Review Status</th>
                     <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider text-right">Action</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-outline-variant dark:divide-gray-800 text-sm">
                   
                   <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors bg-blue-50/20 dark:bg-blue-900/5">
                     <td className="px-4 py-3">
                       <p className="font-bold text-on-surface dark:text-gray-200">#REQ-8901</p>
                       <p className="text-[11px] text-primary dark:text-[#60A5FA] font-data-tabular">User ID: U-1102</p>
                     </td>
                     <td className="px-4 py-3 border-r border-outline-variant dark:border-gray-800">
                       <span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 uppercase">Update Active Service</span>
                     </td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300 font-data-tabular">7 / <span className="font-bold text-green-600">3 Yrs</span></td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300">Medan, Sumatra</td>
                     <td className="px-4 py-3 text-on-surface-variant dark:text-gray-500 italic text-xs">N/A</td>
                     <td className="px-4 py-3">
                       <span className="flex items-center gap-1 text-xs text-primary dark:text-blue-400"><span className="material-symbols-outlined text-[14px]">description</span> SK Pegawai</span>
                     </td>
                     <td className="px-4 py-3"><span className="text-[11px] text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 flex items-center w-max rounded py-0.5 border border-orange-200 dark:border-orange-800">Needs Review</span></td>
                     <td className="px-4 py-3 text-right">
                       <div className="flex items-center justify-end gap-2">
                         <button className="px-3 py-1.5 bg-primary text-white rounded text-xs font-bold hover:opacity-90">Verify Service</button>
                         <button className="w-7 h-7 flex items-center justify-center border border-outline-variant dark:border-gray-700 text-on-surface-variant dark:text-gray-400 rounded hover:bg-surface-variant dark:hover:bg-gray-700"><span className="material-symbols-outlined text-[16px]">more_vert</span></button>
                       </div>
                     </td>
                   </tr>

                   <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors bg-purple-50/20 dark:bg-purple-900/5">
                     <td className="px-4 py-3">
                       <p className="font-bold text-on-surface dark:text-gray-200">#REQ-8902</p>
                       <p className="text-[11px] text-primary dark:text-[#60A5FA] font-data-tabular">User ID: U-3482</p>
                     </td>
                     <td className="px-4 py-3 border-r border-outline-variant dark:border-gray-800">
                       <span className="text-[10px] font-bold px-2 py-1 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 uppercase">Overseas Permission</span>
                     </td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300 font-data-tabular">5 / <span className="font-bold">0 Yrs</span></td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300">Tokyo, Japan</td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300 text-xs">Ph.D. Study (Ext.)</td>
                     <td className="px-4 py-3">
                       <span className="flex items-center gap-1 text-xs text-primary dark:text-blue-400"><span className="material-symbols-outlined text-[14px]">description</span> LoA Univ.</span>
                     </td>
                     <td className="px-4 py-3"><span className="text-[11px] text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 flex items-center w-max rounded py-0.5 border border-orange-200 dark:border-orange-800">Needs Review</span></td>
                     <td className="px-4 py-3 text-right">
                       <div className="flex items-center justify-end gap-2">
                         <button className="px-3 py-1.5 bg-surface border border-outline-variant dark:bg-gray-800 text-on-surface dark:text-white rounded text-xs font-bold hover:bg-surface-variant transition">Log Permission</button>
                         <button className="w-7 h-7 flex items-center justify-center border border-outline-variant dark:border-gray-700 text-on-surface-variant dark:text-gray-400 rounded hover:bg-surface-variant dark:hover:bg-gray-700"><span className="material-symbols-outlined text-[16px]">more_vert</span></button>
                       </div>
                     </td>
                   </tr>

                   <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors bg-orange-50/20 dark:bg-orange-900/5">
                     <td className="px-4 py-3">
                       <p className="font-bold text-on-surface dark:text-gray-200">#REQ-8903</p>
                       <p className="text-[11px] text-primary dark:text-[#60A5FA] font-data-tabular">User ID: U-2910</p>
                     </td>
                     <td className="px-4 py-3 border-r border-outline-variant dark:border-gray-800">
                       <span className="text-[10px] font-bold px-2 py-1 rounded bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 uppercase">CPB Transition Plan</span>
                     </td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300 font-data-tabular">7 / <span className="font-bold">0 Yrs</span></td>
                     <td className="px-4 py-3 text-on-surface dark:text-gray-300">Surabaya</td>
                     <td className="px-4 py-3 text-on-surface-variant dark:text-gray-500 italic text-xs">N/A</td>
                     <td className="px-4 py-3">
                       <span className="flex items-center gap-1 text-xs text-primary dark:text-blue-400"><span className="material-symbols-outlined text-[14px]">description</span> Plan Doc</span>
                     </td>
                     <td className="px-4 py-3"><span className="text-[11px] text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 flex items-center w-max rounded py-0.5 border border-orange-200 dark:border-orange-800">Needs Review</span></td>
                     <td className="px-4 py-3 text-right">
                       <div className="flex items-center justify-end gap-2">
                         <button className="px-3 py-1.5 bg-surface border border-outline-variant dark:bg-gray-800 text-on-surface dark:text-white rounded text-xs font-bold hover:bg-surface-variant transition">Approve Plan</button>
                         <button className="w-7 h-7 flex items-center justify-center border border-outline-variant dark:border-gray-700 text-on-surface-variant dark:text-gray-400 rounded hover:bg-surface-variant dark:hover:bg-gray-700"><span className="material-symbols-outlined text-[16px]">more_vert</span></button>
                       </div>
                     </td>
                   </tr>

                 </tbody>
               </table>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

