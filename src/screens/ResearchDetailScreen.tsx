import React from 'react';

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function ResearchDetailScreen({ onNavigate }: Props) {
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Back Link */}
        <button onClick={() => onNavigate && onNavigate('research-explorer')} className="group flex items-center gap-2 text-sm font-bold text-on-surface-variant dark:text-gray-400 hover:text-primary dark:hover:text-blue-400 mb-8 transition">
          <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
          Back to Research Explorer
        </button>

        {/* Header Content */}
        <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-8 mb-8 shadow-sm">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">Public Health / Digital Health</span>
            <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">verified</span> Consent & Verified
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">Open for Collaboration</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-6 leading-tight">
            Early Stunting Detection System via Mobile App
          </h1>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm mb-8 border-t border-b border-outline-variant dark:border-gray-700 py-6">
            <div>
              <p className="text-on-surface-variant dark:text-gray-500 font-bold mb-1">Author</p>
              <p className="text-on-surface dark:text-gray-200 font-medium">S. Maya</p>
            </div>
            <div>
              <p className="text-on-surface-variant dark:text-gray-500 font-bold mb-1">Study Level</p>
              <p className="text-on-surface dark:text-gray-200 font-medium">Doctoral, Graduated 2023</p>
            </div>
            <div>
              <p className="text-on-surface-variant dark:text-gray-500 font-bold mb-1">Institution</p>
              <p className="text-on-surface dark:text-gray-200 font-medium">University of Indonesia</p>
            </div>
            <div>
              <p className="text-on-surface-variant dark:text-gray-500 font-bold mb-1">Sector Contribution</p>
              <p className="text-on-surface dark:text-gray-200 font-medium">Health Technology</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
             <button className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition shadow-sm flex items-center gap-2">
               <span className="material-symbols-outlined text-[18px]">download</span> Download Abstract
             </button>
             <button className="px-6 py-2.5 bg-surface border border-outline-variant dark:bg-gray-800 dark:border-gray-600 text-on-surface dark:text-white rounded-xl font-bold hover:bg-surface-variant dark:hover:bg-gray-700 transition shadow-sm flex items-center gap-2">
               <span className="material-symbols-outlined text-[18px]">open_in_new</span> View Publication Link
             </button>
             <button onClick={() => onNavigate && onNavigate('collaboration-hub')} className="px-6 py-2.5 bg-surface border border-outline-variant dark:bg-gray-800 dark:border-gray-600 text-primary dark:text-blue-400 rounded-xl font-bold hover:bg-surface-variant dark:hover:bg-gray-700 transition shadow-sm flex items-center gap-2 ml-auto">
               <span className="material-symbols-outlined text-[18px]">handshake</span> Request Collaboration
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-on-surface dark:text-white mb-4 border-b border-outline-variant dark:border-gray-700 pb-2">Abstract</h2>
              <p className="text-on-surface-variant dark:text-gray-300 leading-relaxed mb-6">
                This project addresses the critical issue of child stunting in remote areas of Indonesia by introducing a mobile-based early detection system. By leveraging anthropometric data and simple machine learning models, the app empowers community health workers (Posyandu cadres) to identify at-risk infants quickly. The public summary provides an overview of the methodology, field testing results, and scalability potential for national health programs.
              </p>
              
              <h2 className="text-xl font-bold text-on-surface dark:text-white mb-4 border-b border-outline-variant dark:border-gray-700 pb-2">Problem Addressed</h2>
              <p className="text-on-surface-variant dark:text-gray-300 leading-relaxed mb-6">
                Lack of real-time data collection and delayed analysis at the village level prevent early intervention in child development. Existing methods rely on paper records and delayed monthly aggregate reporting.
              </p>

              <h2 className="text-xl font-bold text-on-surface dark:text-white mb-4 border-b border-outline-variant dark:border-gray-700 pb-2">Public Value</h2>
              <p className="text-on-surface-variant dark:text-gray-300 leading-relaxed mb-6">
                Provides a scalable technological solution to support Indonesia's national strategy to accelerate stunting reduction. Empowers local health workers and improves data accuracy for targeted policy interventions.
              </p>
            </section>

            <section className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-8 shadow-sm">
               <div className="flex justify-between items-center mb-6 border-b border-outline-variant dark:border-gray-700 pb-2">
                 <h2 className="text-xl font-bold text-on-surface dark:text-white">Collaboration Trail</h2>
                 <span className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">timeline</span> Active Impact</span>
               </div>
               <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-8 max-w-xl">Follow the journey from academic research to implementation, partnership, and public impact.</p>

               <div className="relative border-l-2 border-outline-variant dark:border-gray-700 ml-4 space-y-8">
                 
                 <div className="relative pl-6">
                   <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-surface dark:bg-[#1E293B] border-4 border-gray-400"></div>
                   <div className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Year 1 Post-Graduation</div>
                   <h3 className="font-bold text-on-surface dark:text-white mb-1">Research Completed & Presentation</h3>
                   <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl border border-outline-variant dark:border-gray-700">
                     <p className="text-sm text-on-surface-variant dark:text-gray-300 mb-2">Thesis published and presented in a national health forum.</p>
                     <span className="text-[10px] font-bold px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded uppercase">Academic Output</span>
                   </div>
                 </div>

                 <div className="relative pl-6">
                   <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-surface dark:bg-[#1E293B] border-4 border-[#D4AF37]"></div>
                   <div className="text-xs font-bold text-[#D4AF37] mb-1">Year 2</div>
                   <h3 className="font-bold text-on-surface dark:text-white mb-1">Pilot Project Launch</h3>
                   <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl border border-[#D4AF37]/30">
                     <p className="text-sm text-on-surface-variant dark:text-gray-300 mb-2">Capstone prototype implemented with local government as a pilot project in East Java.</p>
                     <div className="flex gap-2">
                       <span className="text-[10px] font-bold px-2 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded uppercase">Local Government Partner</span>
                       <span className="text-[10px] font-bold px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded uppercase flex items-center gap-1"><span className="material-symbols-outlined text-[12px]">verified</span> Verified</span>
                     </div>
                   </div>
                 </div>

                 <div className="relative pl-6">
                   <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-surface dark:bg-[#1E293B] border-4 border-primary"></div>
                   <div className="text-xs font-bold text-primary dark:text-blue-400 mb-1">Year 3</div>
                   <h3 className="font-bold text-on-surface dark:text-white mb-1">Scaling & Implementation</h3>
                   <div className="bg-surface-container-low dark:bg-gray-800 p-4 rounded-xl border border-primary/30">
                     <p className="text-sm text-on-surface-variant dark:text-gray-300 mb-3">Project developed into a robust health dashboard and mobile app used by 500+ community health workers.</p>
                     <button onClick={() => onNavigate && onNavigate('impact-archive')} className="text-xs font-bold text-primary dark:text-blue-400 flex items-center gap-1 hover:underline">
                        <span className="material-symbols-outlined text-[14px]">archive</span> View implementation report in Impact Archive
                     </button>
                   </div>
                 </div>
               </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-on-surface dark:text-white mb-4 border-b border-outline-variant dark:border-gray-700 pb-2">Outputs & Assets</h2>
              <div className="space-y-3">
                <button className="w-full text-center p-3 rounded-xl border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-800 transition flex items-center gap-3 group">
                  <span className="material-symbols-outlined text-[#D4AF37] group-hover:scale-110 transition-transform">article</span>
                  <div>
                    <p className="text-sm font-bold text-on-surface dark:text-gray-200">Public Thesis Summary</p>
                    <p className="text-xs text-on-surface-variant dark:text-gray-500">PDF Document (1.2MB)</p>
                  </div>
                </button>
                <button className="w-full text-left p-3 rounded-xl border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-800 transition flex items-center gap-3 group">
                  <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">code</span>
                  <div>
                    <p className="text-sm font-bold text-on-surface dark:text-gray-200">App Prototype Demo</p>
                    <p className="text-xs text-on-surface-variant dark:text-gray-500">External Link</p>
                  </div>
                </button>
                <button className="w-full text-left p-3 rounded-xl border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-800 transition flex items-center gap-3 group">
                  <span className="material-symbols-outlined text-green-500 group-hover:scale-110 transition-transform">dataset</span>
                  <div>
                    <p className="text-sm font-bold text-on-surface dark:text-gray-200">Anonymized Dataset</p>
                    <p className="text-xs text-on-surface-variant dark:text-gray-500">CSV Archive</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="bg-primary/5 dark:bg-blue-900/20 border border-primary/20 dark:border-blue-800 rounded-3xl p-6 shadow-sm">
               <h2 className="text-lg font-bold text-primary dark:text-blue-400 mb-2">Interested in this project?</h2>
               <p className="text-sm text-on-surface-variant dark:text-gray-300 mb-6">
                 This alumni is open for responsible collaboration regarding this research output. Collaboration requests are sent safely through the platform without exposing private contact details.
               </p>
               <button onClick={() => onNavigate && onNavigate('collaboration-hub')} className="w-full py-3 bg-primary text-white rounded-xl font-bold shadow-sm hover:bg-primary/90 transition flex justify-center items-center gap-2">
                 <span className="material-symbols-outlined text-[18px]">send</span>
                 Send Request via Hub
               </button>
            </div>
            
            <div className="bg-surface-variant/30 dark:bg-gray-800/30 p-4 rounded-xl text-xs text-on-surface-variant dark:text-gray-400 flex items-start gap-2">
              <span className="material-symbols-outlined text-[16px]">info</span>
              <p>Research and capstone projects can become pathways for collaboration and public value. Thesis and capstone data are shown to support learning, innovation, and collaboration.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
