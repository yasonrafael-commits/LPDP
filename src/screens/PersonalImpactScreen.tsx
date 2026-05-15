import React, { useState, useEffect } from 'react';
import Skeleton from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

export default function PersonalImpactScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const [loading, setLoading] = useState(true);
  const [isEmpty, setIsEmpty] = useState(true);

  useEffect(() => {
    // Simulate API load
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
     return (
       <div className="w-full min-h-[calc(100vh-64px)] p-6 md:p-10 space-y-8">
          <Skeleton className="w-full h-40 rounded-2xl" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
             <Skeleton className="h-24 rounded-xl" />
             <Skeleton className="h-24 rounded-xl" />
             <Skeleton className="h-24 rounded-xl" />
             <Skeleton className="h-24 rounded-xl" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <Skeleton className="h-96 rounded-2xl" />
             <Skeleton className="h-96 rounded-2xl" />
          </div>
       </div>
     );
  }

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8 animate-in fade-in duration-300">
      <div className="max-w-[1280px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">My LPDP Impact Tracker</h1>
            <p className="text-on-surface-variant dark:text-gray-400 mt-1">Track your academic, professional, research, and community contributions over time.</p>
          </div>
          <div className="flex gap-3">
             <button onClick={() => setIsEmpty(!isEmpty)} className="bg-surface dark:bg-gray-800 text-on-surface-variant border border-outline-variant font-bold px-4 py-2 rounded-xl text-sm transition">Toggle Empty</button>
             <button className="bg-surface dark:bg-gray-800 text-primary dark:text-[#60A5FA] border border-outline-variant dark:border-gray-700 font-bold px-4 py-2 rounded-xl text-sm hover:bg-surface-variant dark:hover:bg-gray-700 transition">
               <span className="material-symbols-outlined text-[18px] align-middle mr-1">download</span>
               Download Summary
             </button>
             <button onClick={() => onNavigate?.('submit-impact-story')} className="bg-primary dark:bg-blue-600 text-white font-bold px-4 py-2 rounded-xl text-sm hover:opacity-90 transition shadow-sm">
               Submit Annual Update
             </button>
          </div>
        </header>

        {isEmpty ? (
          <EmptyState 
            icon="update"
            title="No Contribution History Yet"
            message="Welcome to your Alumni Impact Dashboard. You have not submitted any contribution updates yet."
            suggestions={[
              "Submit your first annual contribution report",
              "Update your career information",
              "Set your public visibility preference",
              "Connect LinkedIn, ORCID, or Scopus if you choose"
            ]}
            primaryAction={{ label: 'Submit First Update', onClick: () => onNavigate?.('submit-impact-story') }}
            secondaryAction={{ label: 'Set Privacy Preference', onClick: () => alert('Navigate to privacy') }}
            note="Your profile will remain private unless you choose to share it publicly."
          />
        ) : (
          <>
            {/* Profile Card */}
            <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-2 border-primary/20 dark:border-blue-500/20">
                  <img src="https://i.pravatar.cc/150?img=5" alt="Dr. Arya Bayu" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold text-primary dark:text-white">Dr. Arya Bayu</h2>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">verified</span> Alumni Verified
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-[#60A5FA] border border-blue-200 dark:border-blue-800 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[10px]">link</span> LinkedIn Connected
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">diversity_3</span> Open to Mentoring
                      </span>
                    </div>
              </div>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-4 max-w-2xl">
                Ph.D. in Public Health • <span className="font-medium text-on-surface dark:text-gray-300">University College London (Graduated 2021)</span><br/>
                Current Sector: <span className="font-medium text-on-surface dark:text-gray-300">Health Innovation</span> • Visibility: <span className="font-medium text-on-surface dark:text-gray-300">Consent-Based Public Summary</span>
              </p>
            </div>
            <div className="w-full md:w-auto">
              <button className="w-full md:w-auto border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-surface-variant dark:hover:bg-gray-800 transition">
                Edit Visibility Settings
              </button>
            </div>
        </div>

        {/* Insight Card */}
        <div className="bg-tertiary-container dark:bg-purple-900/20 text-on-tertiary-container dark:text-purple-200 p-4 rounded-xl border border-tertiary/20 dark:border-purple-500/20 flex gap-4 items-start">
           <span className="material-symbols-outlined mt-0.5 flex-shrink-0 text-tertiary dark:text-purple-400">insights</span>
           <div>
             <p className="text-sm font-medium">Your strongest contribution area is <strong>Public Health and Medical Innovation</strong>. You have submitted 3 of 5 required annual updates during your mandatory contribution bond period. Thank you for your continued dedication.</p>
           </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
           {[
             { label: 'Reports Submitted', val: '3/5', icon: 'description' },
             { label: 'Research Outputs', val: '12', icon: 'biotech' },
             { label: 'Community Projects', val: '4', icon: 'volunteer_activism' },
             { label: 'People Reached', val: '4.5k+', icon: 'groups' },
             { label: 'Mentoring Hours', val: '120h', icon: 'psychology' },
             { label: 'Verified Impacts', val: '8', icon: 'verified' }
           ].map(stat => (
             <div key={stat.label} className="bg-surface dark:bg-[#111827] p-4 rounded-xl border border-outline-variant dark:border-gray-800 text-center">
               <span className="material-symbols-outlined text-primary/40 dark:text-white/20 mb-2">{stat.icon}</span>
               <p className="font-data-tabular text-xl md:text-2xl font-bold text-primary dark:text-white line-height-tight">{stat.val}</p>
               <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1 uppercase tracking-wider font-medium">{stat.label}</p>
             </div>
           ))}
        </div>

        {/* Timeline & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           
           {/* Timeline */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
             <h3 className="text-lg font-bold text-primary dark:text-white mb-6">5-Year Contribution Timeline</h3>
             
             <div className="space-y-0 relative before:absolute before:inset-0 before:ml-[19px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline-variant dark:before:via-gray-700 before:to-transparent">
               
               {[
                 { year: 'Year 3', title: 'Professional Contribution', status: 'In Progress', active: true, desc: 'Leading rural health digital integration pilot.' },
                 { year: 'Year 2', title: 'Graduation & Return Plan', status: 'Completed', active: false, desc: 'Returned to Indonesia, submitted thesis on maternal health policies.' },
                 { year: 'Year 1', title: 'Academic Development', status: 'Completed', active: false, desc: 'Published 2 systematic reviews, attended WHO symposium.' },
                 { year: 'Year 0', title: 'Scholarship Start', status: 'Completed', active: false, desc: 'Commenced Ph.D. at UCL, signed multi-year bond agreement.' },
               ].map((item, idx) => (
                 <div key={idx} className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group is-active py-4">
                   <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-surface dark:border-[#111827] bg-primary dark:bg-blue-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                     <span className="material-symbols-outlined text-[16px]">{item.active ? 'hourglass_top' : 'check'}</span>
                   </div>
                   <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] px-4">
                     <div className={`p-4 rounded-xl border ${item.active ? 'border-primary/50 dark:border-blue-500/50 bg-primary/5 dark:bg-blue-900/10' : 'border-outline-variant dark:border-gray-800 bg-surface dark:bg-gray-800/50'}`}>
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-on-surface-variant dark:text-gray-500 uppercase">{item.year}</span>
                          <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${item.active ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}`}>{item.status}</span>
                        </div>
                        <h4 className="font-bold text-sm text-on-surface dark:text-gray-200 mb-1">{item.title}</h4>
                        <p className="text-xs text-on-surface-variant dark:text-gray-400">{item.desc}</p>
                        {item.active && (
                          <div className="mt-3 pt-3 border-t border-outline-variant dark:border-gray-700">
                             <button className="text-xs font-bold text-primary dark:text-[#60A5FA] flex items-center gap-1 hover:underline">
                               Update Evidence <span className="material-symbols-outlined text-[14px]">edit</span>
                             </button>
                          </div>
                        )}
                     </div>
                   </div>
                 </div>
               ))}
               
             </div>
           </div>

           {/* Map Contribution */}
           <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
             <div className="p-6 border-b border-outline-variant dark:border-gray-800">
                <h3 className="text-lg font-bold text-primary dark:text-white">My Contribution Map</h3>
             </div>
             <div className="relative flex-1 bg-[#E8F0FE] dark:bg-slate-800 min-h-[300px]">
                {/* Simulated Map UI */}
                <div className="absolute inset-0 opacity-50 dark:opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/a/a2/Indonesia_location_map.svg')] bg-no-repeat bg-center bg-contain p-8"></div>
                
                {/* Map Markers */}
                <div className="absolute top-[40%] left-[20%] group">
                  <div className="w-8 h-8 -mt-8 -ml-4 flex items-center justify-center">
                    <span className="material-symbols-outlined text-error dark:text-red-400 text-3xl drop-shadow filter">location_on</span>
                  </div>
                  <div className="hidden group-hover:block absolute top-0 left-8 bg-surface dark:bg-gray-800 p-2 rounded shadow text-xs border border-outline-variant dark:border-gray-700 w-32 z-10 text-on-surface dark:text-gray-200">
                    <span className="font-bold block mb-1">Jakarta</span>
                    Health Policy Advisory at Ministry of Health.
                  </div>
                </div>

                <div className="absolute top-[55%] left-[55%] group">
                  <div className="w-8 h-8 -mt-8 -ml-4 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary dark:text-blue-400 text-3xl drop-shadow filter animate-bounce">location_on</span>
                  </div>
                  <div className="hidden group-hover:block absolute top-0 left-8 bg-surface dark:bg-gray-800 p-2 rounded shadow text-xs border border-outline-variant dark:border-gray-700 w-32 z-10 text-on-surface dark:text-gray-200">
                    <span className="font-bold block mb-1">NTT</span>
                    Active rural health digital pilot project.
                  </div>
                </div>
             </div>
             <div className="p-4 bg-surface dark:bg-[#111827] flex gap-4 text-xs text-on-surface-variant dark:text-gray-400 items-center justify-center border-t border-outline-variant dark:border-gray-800">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-primary dark:text-blue-400 text-[16px]">location_on</span> Active Pilot</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-error dark:text-red-400 text-[16px]">location_on</span> Policy Advisory</span>
             </div>
           </div>

        </div>
        </>
        )}

      </div>
    </div>
  );
}
