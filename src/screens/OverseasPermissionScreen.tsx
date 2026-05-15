import React from 'react';

export default function OverseasPermissionScreen() {
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        {/* Disclaimer Banner */}
        <div className="bg-surface-container-high dark:bg-gray-800 border border-outline-variant dark:border-gray-700 py-3 px-4 rounded-xl shadow-sm mb-8">
          <div className="flex gap-3 text-xs text-on-surface-variant dark:text-gray-400 items-start md:items-center">
            <span className="material-symbols-outlined text-primary dark:text-[#60A5FA] text-[18px] shrink-0">info</span>
            <p>
              <strong>Disclaimer:</strong> This prototype uses sample data for design demonstration. Official contribution status, permission status, and compliance records must be verified with LPDP’s official institutional data. Personal-level data should only be displayed with consent or shown in aggregated form.
            </p>
          </div>
        </div>

        <header>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Official Overseas Permission</h1>
               <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 mt-2 max-w-3xl">
                 Distinguish between unverified overseas status and officially approved overseas activities.
               </p>
             </div>
          </div>
        </header>

        <p className="text-sm text-on-surface dark:text-gray-300 bg-surface-container-low dark:bg-gray-800/50 p-4 rounded-xl border border-outline-variant dark:border-gray-700 max-w-full">
          Some alumni may remain or work outside Indonesia with official permission. This may include further study, doctoral or postdoctoral research, strategic international employment, global public service, or roles that support Indonesia’s global presence. This dashboard makes those statuses clearer and prevents misinterpretation.
          <br/><br/>
          <span className="italic font-bold text-primary dark:text-[#60A5FA]">“Overseas location does not automatically mean non-compliance. Official permission and contribution context must be considered.”</span>
        </p>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-[11px] font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Further Study</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">650</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-[11px] font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Postdoc Research</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">210</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-[11px] font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Strategic Employment</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">180</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-[11px] font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Intl. Organization</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">125</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between">
             <h3 className="text-[11px] font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Global Research</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">85</p>
           </div>
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-b-4 border-b-orange-400">
             <h3 className="text-[11px] font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Under Review</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">70</p>
           </div>
        </div>

        {/* Permission Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col hover:shadow-md transition">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 inline-block w-max mb-3 uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">school</span> Approved Study Extension
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-on-surface dark:text-white mb-2">Further Study</h4>
              <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-3">Alumni has permission to continue to a higher degree program, such as doctoral study, specialist training, or postdoctoral research.</p>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col hover:shadow-md transition">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 inline-block w-max mb-3 uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">science</span> Approved Research
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-on-surface dark:text-white mb-2">Postdoctoral / Research Appointment</h4>
              <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-3">Alumni is conducting research abroad with official permission and relevant contribution potential for Indonesia.</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col hover:shadow-md transition">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 inline-block w-max mb-3 uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">work</span> Approved Strategic Role
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-on-surface dark:text-white mb-2">Strategic Overseas Employment</h4>
              <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-3">Alumni is working in an international organization, strategic institution, or global role approved by LPDP.</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col hover:shadow-md transition">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400 inline-block w-max mb-3 uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">public</span> Approved Intl. Contribution
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-on-surface dark:text-white mb-2">International Organization</h4>
              <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-3">Alumni contributes through organizations such as global development agencies, international NGOs, or multilateral institutions.</p>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-xl border border-outline-variant dark:border-gray-800 p-5 flex flex-col hover:shadow-md transition">
            <span className="text-[10px] font-bold px-2 py-1 rounded bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 inline-block w-max mb-3 uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">assignment</span> Approved Assignment
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-on-surface dark:text-white mb-2">Temporary Official Assignment</h4>
              <p className="text-xs text-on-surface-variant dark:text-gray-400 line-clamp-3">Alumni is temporarily placed abroad for an approved assignment, project, or professional responsibility connected to Indonesia.</p>
            </div>
          </div>
        </div>

        {/* Permission Data Table */}
        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
           <div className="p-4 border-b border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
             <h3 className="font-bold text-on-surface dark:text-white">Active Overseas Permissions</h3>
             <div className="flex gap-2">
                <input type="text" placeholder="Search by name, country..." className="px-3 py-1.5 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg text-sm" />
                <button className="px-3 py-1.5 border border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 rounded-lg text-sm flex items-center gap-1 hover:bg-surface-variant dark:hover:bg-gray-800 transition dark:text-gray-300">
                 <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
               </button>
             </div>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-center border-collapse min-w-[1200px]">
               <thead>
                 <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-lowest dark:bg-[#111827]">
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Profile ID / Name</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Permission Type</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Country</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Institution / Org</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">End Date</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Service Clock</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider">Verification</th>
                   <th className="px-4 py-3 text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-wider text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-800 text-sm">
                 <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors">
                   <td className="px-4 py-3">
                     <p className="font-bold text-on-surface dark:text-gray-200">Dr. Aris</p>
                     <p className="text-[11px] text-on-surface-variant dark:text-gray-500 font-data-tabular">ID: OVS-9912</p>
                   </td>
                   <td className="px-4 py-3"><span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 uppercase">Further Study / Postdoc</span></td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300 flex items-center gap-2"><span className="text-lg">🇬🇧</span> UK</td>
                   <td className="px-4 py-3 text-xs text-on-surface dark:text-gray-300">University College London</td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300 font-data-tabular">Aug 2026</td>
                   <td className="px-4 py-3">
                     <span className="border border-outline-variant dark:border-gray-700 text-[11px] rounded px-2 py-0.5 text-on-surface-variant dark:text-gray-400">Paused with Permission</span>
                   </td>
                   <td className="px-4 py-3"><span className="text-[11px] text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 flex items-center w-max rounded py-0.5 border border-green-200 dark:border-green-800">Has Document</span></td>
                   <td className="px-4 py-3 text-right">
                     <button className="text-primary dark:text-[#60A5FA] font-bold text-xs hover:underline">View Context</button>
                   </td>
                 </tr>
                 <tr className="hover:bg-surface-container-low/50 dark:hover:bg-gray-800/30 transition-colors">
                   <td className="px-4 py-3">
                     <p className="font-bold text-on-surface dark:text-gray-200">Rina W.</p>
                     <p className="text-[11px] text-on-surface-variant dark:text-gray-500 font-data-tabular">ID: OVS-9913</p>
                   </td>
                   <td className="px-4 py-3"><span className="text-[10px] font-bold px-2 py-1 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 uppercase">Strategic Employment</span></td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300 flex items-center gap-2"><span className="text-lg">🇨🇭</span> Switzerland</td>
                   <td className="px-4 py-3 text-xs text-on-surface dark:text-gray-300">World Health Organization</td>
                   <td className="px-4 py-3 text-on-surface dark:text-gray-300 font-data-tabular">Dec 2025</td>
                   <td className="px-4 py-3">
                     <span className="border border-green-200 dark:border-green-800/50 bg-green-50 dark:bg-green-900/10 text-[11px] rounded px-2 py-0.5 text-green-700 dark:text-green-400">Counts Toward Contribution</span>
                   </td>
                   <td className="px-4 py-3"><span className="text-[11px] text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 flex items-center w-max rounded py-0.5 border border-green-200 dark:border-green-800">Has Document</span></td>
                   <td className="px-4 py-3 text-right">
                     <button className="text-primary dark:text-[#60A5FA] font-bold text-xs hover:underline">View Context</button>
                   </td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>

      </div>
    </div>
  );
}

