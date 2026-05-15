import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PartnerDashboardScreen() {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';

  return (
    <div className="p-4 md:p-8 max-w-[1440px] mx-auto animate-in fade-in duration-300">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-2">Partner Dashboard</h1>
          <p className="text-on-surface-variant dark:text-gray-400 max-w-3xl text-lg">
            Manage your organization's job postings, connect with the LPDP talent pool, and request research collaborations.
          </p>
        </div>
        <button className="bg-primary text-white font-bold py-2 px-4 rounded-xl shadow-md hover:bg-primary/90 transition flex items-center gap-2">
          <span className="material-symbols-outlined">add</span> Post Job Opportunity
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center">
               <span className="material-symbols-outlined">work</span>
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Active Postings</p>
              <p className="text-2xl font-bold text-on-surface dark:text-white">4</p>
            </div>
          </div>
        </div>
        <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center">
               <span className="material-symbols-outlined">group</span>
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">New Applications</p>
              <p className="text-2xl font-bold text-on-surface dark:text-white">24</p>
            </div>
          </div>
        </div>
        <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl flex items-center justify-center">
               <span className="material-symbols-outlined">handshake</span>
            </div>
            <div>
              <p className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Collab Requests</p>
              <p className="text-2xl font-bold text-on-surface dark:text-white">2</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-on-surface dark:text-white mb-4">Recent Applications</h2>
          <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm">
             <table className="w-full text-center text-sm">
               <thead className="bg-surface-container dark:bg-gray-800 text-on-surface-variant dark:text-gray-400 border-b border-outline-variant dark:border-gray-700">
                 <tr>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Candidate</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Role Applied</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Status</th>
                   <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-700 text-on-surface dark:text-gray-300">
                 <tr className="hover:bg-surface-variant/50 transition">
                   <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">AB</div>
                       <div>
                         <p className="font-bold">A.B. (Verified Alumni)</p>
                         <p className="text-xs text-on-surface-variant">Data Scientist</p>
                       </div>
                     </div>
                   </td>
                   <td className="px-6 py-4">Senior Data Analyst</td>
                   <td className="px-6 py-4">
                     <span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-bold rounded">New</span>
                   </td>
                   <td className="px-6 py-4">
                     <button className="text-primary dark:text-blue-400 font-bold hover:underline">Review</button>
                   </td>
                 </tr>
               </tbody>
             </table>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-on-surface dark:text-white mb-4">Organization Profile</h2>
          <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm">
             <div className="w-20 h-20 bg-surface-container dark:bg-gray-800 rounded-xl border border-outline-variant dark:border-gray-700 flex items-center justify-center mb-4">
               <span className="material-symbols-outlined text-[32px] text-on-surface-variant">corporate_fare</span>
             </div>
             <h3 className="font-bold text-lg text-on-surface dark:text-white flex items-center gap-1">National Data Agency <span className="material-symbols-outlined text-[16px] text-green-500">verified</span></h3>
             <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-4">Government Sector</p>
             <p className="text-sm text-background bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400 p-2 rounded border border-yellow-200 dark:border-yellow-800/50 mb-6">
               Note: Partner institutions can only access candidate details if the alumni has applied or given consent.
             </p>

             <button className="w-full py-2 border border-outline-variant dark:border-gray-600 rounded-lg text-sm font-bold text-on-surface hover:bg-surface-variant dark:text-white dark:hover:bg-gray-700 transition">
               Edit Profile
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
