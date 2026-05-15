import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function AdminAuditLogScreen() {
  const { language } = useLanguage();
  const isEn = language === 'EN';
  
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  const mockLogs = [
    {
      id: "LOG-9021",
      timestamp: "2023-11-20 14:32:01",
      admin: "Admin Reza",
      action: "Verified Record",
      recordType: "Contribution Report",
      recordId: "REP-4592",
      prevStatus: "Under Review",
      newStatus: "Verified",
      reason: "Supporting documents match institutional records.",
      ip: "10.0.0.45",
      risk: "Low"
    },
    {
      id: "LOG-9020",
      timestamp: "2023-11-20 11:15:44",
      admin: "Admin Siti",
      action: "Updated Permission Status",
      recordType: "Alumni Profile",
      recordId: "ALU-1029",
      prevStatus: "None",
      newStatus: "Official Permission Recorded",
      reason: "LoC approved for international posting.",
      ip: "10.0.0.22",
      risk: "Medium"
    },
    {
      id: "LOG-9019",
      timestamp: "2023-11-19 09:45:12",
      admin: "System",
      action: "Failed Login Attempts",
      recordType: "Admin Account",
      recordId: "ADM-005",
      prevStatus: "-",
      newStatus: "Locked",
      reason: "5 failed MFA attempts.",
      ip: "192.168.1.100",
      risk: "High"
    }
  ];

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8 animate-in fade-in duration-300">
        
        <header>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 text-xs font-bold rounded flex items-center gap-1.5 border border-red-200 dark:border-red-800">
              <span className="material-symbols-outlined text-[14px]">shield</span> Admin Only
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            {isEn ? 'Admin Audit Log' : 'Log Audit Admin'}
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 mt-2 max-w-3xl">
            {isEn ? 'Track changes to verification status, service records, contribution reports, public visibility, and data corrections.' : 'Lacak perubahan pada status verifikasi, catatan layanan, laporan kontribusi, visibilitas publik, dan koreksi data.'}
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div className="bg-surface dark:bg-gray-800 p-4 border border-outline-variant dark:border-gray-700 rounded-xl">
             <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-1">{isEn ? 'Verification Changes' : 'Perubahan Verifikasi'}</p>
             <p className="text-2xl font-bold text-on-surface dark:text-white">24</p>
          </div>
          <div className="bg-surface dark:bg-gray-800 p-4 border border-outline-variant dark:border-gray-700 rounded-xl">
             <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-1">{isEn ? 'Pending Reviews' : 'Menunggu Tinjauan'}</p>
             <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">12</p>
          </div>
          <div className="bg-surface dark:bg-gray-800 p-4 border border-outline-variant dark:border-gray-700 rounded-xl">
             <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-1">{isEn ? 'Visibility Changes' : 'Perubahan Visibilitas'}</p>
             <p className="text-2xl font-bold text-primary dark:text-[#60A5FA]">8</p>
          </div>
          <div className="bg-surface dark:bg-gray-800 p-4 border border-outline-variant dark:border-gray-700 rounded-xl">
             <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-1">{isEn ? 'Failed Logins' : 'Login Gagal'}</p>
             <p className="text-2xl font-bold text-red-600 dark:text-red-400">3</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-outline-variant dark:border-gray-800 flex flex-wrap gap-3">
             <input type="date" className="bg-surface border border-outline-variant dark:bg-gray-800 dark:border-gray-700 px-3 py-1.5 rounded-lg text-sm text-on-surface dark:text-white focus:outline-none" />
             <select className="bg-surface border border-outline-variant dark:bg-gray-800 dark:border-gray-700 px-3 py-1.5 rounded-lg text-sm text-on-surface dark:text-white focus:outline-none">
                <option>All Actions</option>
                <option>Verified Record</option>
                <option>Updated Permission</option>
             </select>
             <select className="bg-surface border border-outline-variant dark:bg-gray-800 dark:border-gray-700 px-3 py-1.5 rounded-lg text-sm text-on-surface dark:text-white focus:outline-none">
                <option>All Admins</option>
             </select>
          </div>

          <div className="overflow-x-auto">
             <table className="w-full text-center border-collapse text-sm">
               <thead>
                 <tr className="border-b border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/50">
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Timestamp</th>
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Admin</th>
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Action Type</th>
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Target Record</th>
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Changes</th>
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Risk</th>
                   <th className="px-4 py-3 font-bold text-on-surface-variant dark:text-gray-400">Detail</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-800">
                 {mockLogs.map(log => (
                   <tr key={log.id} className="hover:bg-surface-variant/30 dark:hover:bg-gray-800/30 transition">
                     <td className="px-4 py-3 text-on-surface-variant dark:text-gray-500 whitespace-nowrap">{log.timestamp}</td>
                     <td className="px-4 py-3 font-medium text-on-surface dark:text-gray-300">{log.admin}</td>
                     <td className="px-4 py-3 font-bold text-on-surface dark:text-white">{log.action}</td>
                     <td className="px-4 py-3">
                        <p className="text-on-surface dark:text-gray-300">{log.recordType}</p>
                        <p className="text-xs text-on-surface-variant dark:text-gray-500">{log.recordId}</p>
                     </td>
                     <td className="px-4 py-3">
                        <div className="flex items-center gap-2 text-xs">
                           <span className="px-2 py-0.5 bg-surface-variant dark:bg-gray-800 rounded text-on-surface-variant dark:text-gray-400">{log.prevStatus}</span>
                           <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                           <span className={`px-2 py-0.5 rounded font-bold ${log.newStatus === 'Verified' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-[#60A5FA]'}`}>{log.newStatus}</span>
                        </div>
                     </td>
                     <td className="px-4 py-3">
                        <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded ${log.risk === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : log.risk === 'Medium' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-surface-variant dark:bg-gray-800 text-on-surface-variant dark:text-gray-400'}`}>
                          {log.risk}
                        </span>
                     </td>
                     <td className="px-4 py-3">
                        <button onClick={() => setSelectedLog(log)} className="text-primary dark:text-[#60A5FA] hover:underline text-xs font-bold">View</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>
      </div>

      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 dark:bg-gray-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-2xl p-6 max-w-lg w-full shadow-xl">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-on-surface dark:text-white">Audit Log Detail</h3>
                <button onClick={() => setSelectedLog(null)} className="text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-white">
                  <span className="material-symbols-outlined">close</span>
                </button>
             </div>

             <div className="space-y-4 text-sm">
                <div className="flex justify-between py-2 border-b border-outline-variant dark:border-gray-700">
                  <span className="text-on-surface-variant dark:text-gray-400">Log ID</span>
                  <span className="font-medium text-on-surface dark:text-white">{selectedLog.id}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant dark:border-gray-700">
                  <span className="text-on-surface-variant dark:text-gray-400">Timestamp</span>
                  <span className="font-medium text-on-surface dark:text-white">{selectedLog.timestamp}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant dark:border-gray-700">
                  <span className="text-on-surface-variant dark:text-gray-400">Admin User</span>
                  <span className="font-medium text-on-surface dark:text-white">{selectedLog.admin}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant dark:border-gray-700">
                  <span className="text-on-surface-variant dark:text-gray-400">IP Address</span>
                  <span className="font-medium text-on-surface dark:text-white">{selectedLog.ip}</span>
                </div>
                
                <div className="pt-2">
                  <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-1">Reason / Note</p>
                  <div className="p-3 bg-surface-container-low dark:bg-gray-900 rounded border border-outline-variant dark:border-gray-700">
                    <p className="text-on-surface dark:text-gray-300">{selectedLog.reason}</p>
                  </div>
                </div>
             </div>

             <div className="mt-6 flex justify-end">
                <button onClick={() => setSelectedLog(null)} className="px-4 py-2 bg-surface-variant text-on-surface dark:bg-gray-700 dark:text-white rounded hover:bg-outline-variant transition font-bold text-sm">Close</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
