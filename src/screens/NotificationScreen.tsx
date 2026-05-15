import React, { useState } from 'react';

export default function NotificationScreen() {
  const [filter, setFilter] = useState('All');

  const notifications = [
    { id: 1, title: 'Your contribution report has been verified.', category: 'Verification', time: '2 hours ago', read: false, icon: 'verified' },
    { id: 2, title: 'A new regional impact report for NTT is available.', category: 'Reports', time: '1 day ago', read: false, icon: 'map' },
    { id: 3, title: 'Your LinkedIn profile connection needs confirmation.', category: 'Profile', time: '2 days ago', read: true, icon: 'link' },
    { id: 4, title: 'A new public trust survey is open.', category: 'Co-Design', time: '3 days ago', read: true, icon: 'forum' },
    { id: 5, title: 'Your annual update reminder is due next month.', category: 'System', time: '1 week ago', read: true, icon: 'event' },
    { id: 6, title: 'A new research impact dashboard update is available.', category: 'Research', time: '2 weeks ago', read: true, icon: 'biotech' },
  ];

  const filters = ['All', 'Unread', 'Verification', 'Reports', 'Profile', 'Research', 'Co-Design'];

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Notifications</h1>
            <p className="text-on-surface-variant dark:text-gray-400 mt-1">Stay updated on your contributions, reports, and system alerts.</p>
          </div>
          <button className="hidden sm:flex text-sm text-primary dark:text-[#60A5FA] font-bold items-center gap-2 px-4 py-2 rounded-lg hover:bg-surface-variant dark:hover:bg-gray-800 transition">
            <span className="material-symbols-outlined text-[18px]">settings</span>
            Preferences
          </button>
        </header>

        <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 no-scrollbar">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === f ? 'bg-primary dark:bg-[#1E3A8A] text-on-primary dark:text-white' : 'bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface-variant dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-700'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="bg-surface dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="divide-y divide-outline-variant dark:divide-gray-800">
            {notifications.map(notif => (
              <div key={notif.id} className={`p-4 sm:p-5 flex items-start gap-4 transition-colors hover:bg-surface-container-lowest dark:hover:bg-gray-800/50 ${!notif.read ? 'bg-[#F8FAFC] dark:bg-gray-800/20' : ''}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${!notif.read ? 'bg-primary text-on-primary dark:bg-blue-600 dark:text-white' : 'bg-surface-variant dark:bg-gray-700 text-on-surface-variant dark:text-gray-400'}`}>
                  <span className="material-symbols-outlined text-[20px]">{notif.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm sm:text-base text-on-surface dark:text-gray-200 ${!notif.read ? 'font-bold' : ''}`}>{notif.title}</p>
                    <span className="text-xs text-on-surface-variant dark:text-gray-500 whitespace-nowrap shrink-0">{notif.time}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-[#60A5FA] bg-primary-container/30 dark:bg-blue-900/30 px-2 py-0.5 rounded">{notif.category}</span>
                    {!notif.read && <span className="w-2 h-2 rounded-full bg-error ml-auto sm:ml-0"></span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
