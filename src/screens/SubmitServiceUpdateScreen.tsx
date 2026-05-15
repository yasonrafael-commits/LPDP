import React, { useState } from 'react';

type UserRole = 'public' | 'awardee' | 'cpb' | 'alumni' | 'admin' | 'partner' | null;

export default function SubmitServiceUpdateScreen({ userRole, onNavigate }: { userRole: UserRole, onNavigate: (s: string) => void }) {
  const isAwardee = userRole === 'awardee';
  const isAlumni = userRole === 'alumni';
  
  const [updateType, setUpdateType] = useState(isAwardee ? 'study_progress' : 'annual_progress');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onNavigate('dashboard');
    }, 1500);
  };

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8 flex justify-center">
      <div className="max-w-3xl w-full">
        
        <header className="mb-8 text-center max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">
            {isAwardee ? 'Submit Study Progress Report' : 'Submit Contribution Update'}
          </h1>
          <p className="text-sm text-on-surface-variant dark:text-gray-400">
            {isAwardee 
              ? 'Report your current academic milestones, grades, and research progress for the ongoing semester.'
              : 'Keep your service record accurate. Annual updates are required to maintain active compliant status.'}
          </p>
        </header>

        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
           
           <div className="bg-surface-container-low dark:bg-gray-800/30 p-4 border-b border-outline-variant dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-primary/10 text-primary dark:bg-gray-800 dark:text-blue-400 flex items-center justify-center font-bold">
                 {isAwardee ? 'AS' : 'BS'}
               </div>
               <div>
                 <p className="text-sm font-bold text-on-surface dark:text-gray-200">{isAwardee ? 'Awardee Student' : 'Budi Santoso'}</p>
                 <p className="text-xs text-on-surface-variant dark:text-gray-500 font-data-tabular">ID: {isAwardee ? 'AWD-2024-4210' : 'ALUM-2022-8491'}</p>
               </div>
             </div>
             
             <div className="text-center md:text-right">
               <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-0.5">Current Status</p>
               <span className="text-[11px] font-bold px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 uppercase flex items-center gap-1 w-max ml-auto md:ml-0">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div> 
                 {isAwardee ? 'Ongoing Study (Year 2)' : 'Active Service (Year 3)'}
               </span>
             </div>
           </div>

           <form className="p-6 md:p-8 space-y-8" onSubmit={handleSubmit}>
             
             {/* Update Type Selection */}
             <div className="space-y-3">
                <label className="block text-sm font-bold text-on-surface dark:text-gray-200">What type of update are you submitting?</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                   {isAwardee ? (
                     <>
                        <label className={`cursor-pointer flex items-start gap-3 p-4 border rounded-xl transition ${updateType === 'study_progress' ? 'border-primary bg-primary/5 dark:border-blue-500 dark:bg-blue-500/10' : 'border-outline-variant dark:border-gray-700 hover:bg-surface-container dark:hover:bg-gray-800/50'}`}>
                          <input type="radio" value="study_progress" checked={updateType === 'study_progress'} onChange={() => setUpdateType('study_progress')} className="mt-1" />
                          <div>
                            <p className="font-bold text-sm text-on-surface dark:text-gray-200 mb-1">Periodic Study Report</p>
                            <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">Regular semester update to track academic performance.</p>
                          </div>
                        </label>
                        <label className={`cursor-pointer flex items-start gap-3 p-4 border rounded-xl transition ${updateType === 'thesis_milestone' ? 'border-primary bg-primary/5 dark:border-blue-500 dark:bg-blue-500/10' : 'border-outline-variant dark:border-gray-700 hover:bg-surface-container dark:hover:bg-gray-800/50'}`}>
                          <input type="radio" value="thesis_milestone" checked={updateType === 'thesis_milestone'} onChange={() => setUpdateType('thesis_milestone')} className="mt-1" />
                          <div>
                            <p className="font-bold text-sm text-on-surface dark:text-gray-200 mb-1">Thesis/Research Milestone</p>
                            <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">Report on defense progress, publications, or lab results.</p>
                          </div>
                        </label>
                     </>
                   ) : (
                     <>
                        <label className={`cursor-pointer flex items-start gap-3 p-4 border rounded-xl transition ${updateType === 'annual_progress' ? 'border-primary bg-primary/5 dark:border-blue-500 dark:bg-blue-500/10' : 'border-outline-variant dark:border-gray-700 hover:bg-surface-container dark:hover:bg-gray-800/50'}`}>
                          <input type="radio" value="annual_progress" checked={updateType === 'annual_progress'} onChange={() => setUpdateType('annual_progress')} className="mt-1" />
                          <div>
                            <p className="font-bold text-sm text-on-surface dark:text-gray-200 mb-1">Annual Service Progress</p>
                            <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">Regular yearly update to prove active contribution in Indonesia.</p>
                          </div>
                        </label>
                        <label className={`cursor-pointer flex items-start gap-3 p-4 border rounded-xl transition ${updateType === 'career_change' ? 'border-primary bg-primary/5 dark:border-blue-500 dark:bg-blue-500/10' : 'border-outline-variant dark:border-gray-700 hover:bg-surface-container dark:hover:bg-gray-800/50'}`}>
                          <input type="radio" value="career_change" checked={updateType === 'career_change'} onChange={() => setUpdateType('career_change')} className="mt-1" />
                          <div>
                            <p className="font-bold text-sm text-on-surface dark:text-gray-200 mb-1">Career Change/Promotion</p>
                            <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">Report update to employer or professional status.</p>
                          </div>
                        </label>
                     </>
                   )}
                </div>
              </div>

              {/* Dynamic Form Content */}
              <div className="space-y-6 pt-6 border-t border-outline-variant dark:border-gray-800">
                 <h3 className="text-lg font-bold text-on-surface dark:text-white">Provide Update Details</h3>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {isAwardee ? (
                     <>
                       <div className="space-y-2">
                         <label className="block text-sm font-medium text-on-surface-variant dark:text-gray-400">Current Semester</label>
                         <input type="text" className="w-full bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg px-4 py-2.5 text-on-surface dark:text-white focus:outline-none focus:border-primary" placeholder="e.g., Semester 4" defaultValue="Semester 4" />
                       </div>
                       <div className="space-y-2">
                         <label className="block text-sm font-medium text-on-surface-variant dark:text-gray-400">Current GPA</label>
                         <input type="text" className="w-full bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg px-4 py-2.5 text-on-surface dark:text-white focus:outline-none focus:border-primary" placeholder="e.g., 3.85" />
                       </div>
                     </>
                   ) : (
                     <>
                       <div className="space-y-2">
                         <label className="block text-sm font-medium text-on-surface-variant dark:text-gray-400">Current Work Location</label>
                         <input type="text" className="w-full bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg px-4 py-2.5 text-on-surface dark:text-white focus:outline-none focus:border-primary" placeholder="e.g., Jakarta, Indonesia" defaultValue="Jakarta, Indonesia" />
                       </div>
                       <div className="space-y-2">
                         <label className="block text-sm font-medium text-on-surface-variant dark:text-gray-400">Current Organization / Employer</label>
                         <input type="text" className="w-full bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg px-4 py-2.5 text-on-surface dark:text-white focus:outline-none focus:border-primary" placeholder="Company or Institution name" defaultValue="Ministry of Health" />
                       </div>
                     </>
                   )}
                 </div>

                 <div className="space-y-2">
                   <label className="block text-sm font-medium text-on-surface-variant dark:text-gray-400">
                     {isAwardee ? 'Brief Description of Study Progress' : 'Brief Description of Current Contribution'}
                   </label>
                   <textarea rows={4} className="w-full bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-lg px-4 py-2.5 text-on-surface dark:text-white focus:outline-none focus:border-primary" placeholder={isAwardee ? "Describe your thesis progress or study successes..." : "Briefly describe how your current role contributes to Indonesia..."}></textarea>
                 </div>

                 <div className="space-y-3 pt-4">
                   <label className="block text-sm font-medium text-on-surface-variant dark:text-gray-400">Supporting Evidence (Required)</label>
                   <div className="border-2 border-dashed border-outline-variant dark:border-gray-700 rounded-xl p-8 text-center hover:bg-surface-container dark:hover:bg-gray-800/50 transition cursor-pointer">
                      <span className="material-symbols-outlined text-[32px] text-on-surface-variant dark:text-gray-500 mb-2">upload_file</span>
                      <p className="text-sm font-medium text-on-surface dark:text-gray-300">Click to upload or drag & drop</p>
                      <p className="text-xs text-on-surface-variant dark:text-gray-500 mt-1">PDF, JPG, or PNG (Max 5MB). {isAwardee ? 'Examples: Transcript, Grades SK' : 'Examples: SK Pegawai, Contract, LoA'}</p>
                   </div>
                 </div>
              </div>

              <div className="pt-6 border-t border-outline-variant dark:border-gray-800">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-1" required />
                  <span className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed">
                    I declare that the information provided is accurate and truthful. I understand that falsifying records is a violation of the LPDP code of conduct.
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                 <button onClick={() => onNavigate('dashboard')} type="button" className="px-5 py-2.5 rounded-lg border border-outline-variant dark:border-gray-700 text-on-surface dark:text-gray-300 font-bold text-sm hover:bg-surface-container dark:hover:bg-gray-800 transition">Cancel</button>
                 <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-sm hover:bg-primary/90 transition shadow-sm flex items-center gap-2">
                   {isSubmitting ? (
                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                   ) : (
                     <span className="material-symbols-outlined text-[18px]">send</span>
                   )}
                   {isSubmitting ? 'Submitting...' : 'Submit Report'}
                 </button>
              </div>
              
           </form>
        </div>

      </div>
    </div>
  );
}
