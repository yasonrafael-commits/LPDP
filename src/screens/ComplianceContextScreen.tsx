import React from 'react';

export default function ComplianceContextScreen() {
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
          <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Compliance and Context Dashboard</h1>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 mt-2 max-w-3xl">
            Understand service progress with context, not oversimplified labels.
          </p>
          <p className="text-xs font-bold text-primary/80 dark:text-blue-400 mt-4 italic uppercase tracking-wider">
            “Responsible transparency avoids oversimplifying complex alumni journeys.”
          </p>
        </header>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-l-4 border-l-green-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Active / Completed / Approved</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">84%</p>
             <p className="text-[10px] text-green-600 dark:text-green-400 mt-1 font-bold">Compliant Status</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-l-4 border-l-orange-400">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Transition Cases (CPB)</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">2,140</p>
             <p className="text-[10px] text-orange-600 dark:text-orange-400 mt-1 font-bold">Recent Grads</p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-l-4 border-l-purple-500">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Permission Cases</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">1,320</p>
             <p className="text-[10px] text-purple-600 dark:text-purple-400 mt-1 font-bold">Officially Abroad</p>
           </div>
           
           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-l-4 border-l-gray-400">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Under Review</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">640</p>
             <p className="text-[10px] text-gray-500 mt-1 font-bold">Pending Verification</p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between border-l-4 border-l-red-400">
             <h3 className="text-xs font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider mb-2">Needs Admin Follow-Up</h3>
             <p className="text-2xl font-bold font-data-tabular text-on-surface dark:text-white">125</p>
             <p className="text-[10px] text-red-500 mt-1 font-bold">Action Required</p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] p-4 rounded-2xl shadow-sm border border-outline-variant dark:border-gray-800 flex flex-col justify-between bg-blue-50/30 dark:bg-blue-900/10">
             <h3 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider mb-2">Verified Data</h3>
             <p className="text-2xl font-bold font-data-tabular text-blue-700 dark:text-blue-400">92%</p>
             <p className="text-[10px] text-blue-600 dark:text-blue-500 mt-1 font-bold">System Confidence</p>
           </div>
        </div>

        {/* Context Explanation Cards */}
        <h2 className="text-xl font-bold text-primary dark:text-white mt-12 mb-6">How to Interpret Status Data</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
           <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-2xl border border-outline-variant dark:border-gray-800 p-6 shadow-sm hover:-translate-y-1 transition-transform">
             <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center mb-4">
               <span className="material-symbols-outlined text-[24px]">verified</span>
             </div>
             <h3 className="font-bold text-on-surface dark:text-white mb-2">Active or Completed</h3>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed">
               Alumni are currently serving or have completed the contribution period. This represents the core bulk of successful awardee return and contribution.
             </p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-2xl border border-outline-variant dark:border-gray-800 p-6 shadow-sm hover:-translate-y-1 transition-transform">
             <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 flex items-center justify-center mb-4">
               <span className="material-symbols-outlined text-[24px]">transfer_within_a_station</span>
             </div>
             <h3 className="font-bold text-on-surface dark:text-white mb-2">CPB Transition</h3>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed">
               Recently graduated alumni may still be in a reasonable post-study transition period. They are not "missing"; they are preparing to serve.
             </p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-2xl border border-outline-variant dark:border-gray-800 p-6 shadow-sm hover:-translate-y-1 transition-transform">
             <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 flex items-center justify-center mb-4">
               <span className="material-symbols-outlined text-[24px]">flight_takeoff</span>
             </div>
             <h3 className="font-bold text-on-surface dark:text-white mb-2">Official Permission</h3>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed">
               Some overseas cases are officially approved (e.g., Postdocs, Strategic Roles) and should not be interpreted as non-compliance or "brain drain".
             </p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-2xl border border-outline-variant dark:border-gray-800 p-6 shadow-sm hover:-translate-y-1 transition-transform">
             <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 flex items-center justify-center mb-4">
               <span className="material-symbols-outlined text-[24px]">pending_actions</span>
             </div>
             <h3 className="font-bold text-on-surface dark:text-white mb-2">Under Review</h3>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed">
               Some records require additional verification before being categorized. The admin team is actively confirming these statuses with the alumni.
             </p>
           </div>

           <div className="bg-surface-container-lowest dark:bg-[#111827] rounded-2xl border border-red-200 dark:border-red-900/30 p-6 shadow-sm hover:-translate-y-1 transition-transform bg-red-50/50 dark:bg-red-900/5">
             <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 flex items-center justify-center mb-4">
               <span className="material-symbols-outlined text-[24px]">contact_support</span>
             </div>
             <h3 className="font-bold text-red-900 dark:text-red-300 mb-2">Needs Clarification</h3>
             <p className="text-sm text-red-800/80 dark:text-red-200/70 leading-relaxed">
               This does not automatically mean non-compliance. It means more information is needed from the alumni to update the system.
             </p>
           </div>
        </div>

      </div>
    </div>
  );
}

