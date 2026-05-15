import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function CollaborationHubScreen({ onNavigate }: Props) {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const projects = [
    { title: 'Early Stunting Detection System via Mobile App', sector: 'Health Tech', author: 'S. Maya', type: 'Implementation / Pilot', region: 'East Java', status: 'Active', desc: 'Seeking local government partners to expand pilot program to new districts.' },
    { title: 'Optimizing Perovskite-Based Solar Panels', sector: 'Green Energy', author: 'R. Adi', type: 'Research Partnership', region: 'National', status: 'Active', desc: 'Looking for academic or industry researchers to collaborate on stress-testing new panel materials.' },
    { title: 'Digital Literacy Toolkit for Rural Teachers', sector: 'Education', author: 'Budi H.', type: 'Community Implementation', region: 'NTT', status: 'Active', desc: 'Seeking NGOs or CSR funding to print and distribute physical toolkits to schools without reliable internet.' },
  ];

  const handleRequest = (project: any) => {
    setSelectedProject(project);
    setShowRequestModal(true);
  };

  const renderModal = () => {
    if (!showRequestModal) return null;

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
        <div className="bg-surface dark:bg-gray-900 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-outline-variant dark:border-gray-700">
          <div className="p-6 border-b border-outline-variant dark:border-gray-800 flex justify-between items-start bg-surface-container-low dark:bg-gray-800/50">
            <div>
              <h2 className="text-2xl font-bold text-on-surface dark:text-white">Request Collaboration</h2>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 mt-1">For: {selectedProject?.title}</p>
            </div>
            <button onClick={() => setShowRequestModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-variant dark:hover:bg-gray-700 transition">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <div className="overflow-y-auto p-6 flex-1 bg-surface dark:bg-gray-900">
            <div className="bg-primary/5 dark:bg-blue-500/10 border-l-2 border-primary p-3 rounded-r text-sm text-on-surface-variant dark:text-gray-300 mb-6 flex gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">shield_lock</span>
              <span><strong>Safe Connection:</strong> Collaboration requests are handled through the platform. Personal email, phone number, and private contact details are not shown publicly.</span>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant dark:text-gray-400 mb-1">Name</label>
                  <input type="text" className="w-full px-4 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary text-on-surface dark:text-white" placeholder="Your full name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant dark:text-gray-400 mb-1">Organization</label>
                  <input type="text" className="w-full px-4 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary text-on-surface dark:text-white" placeholder="Company, NGO, Govt, etc." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant dark:text-gray-400 mb-1">Role</label>
                  <input type="text" className="w-full px-4 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary text-on-surface dark:text-white" placeholder="Your job title" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant dark:text-gray-400 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary text-on-surface dark:text-white" placeholder="Your contact email" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-on-surface-variant dark:text-gray-400 mb-1">Collaboration Interest</label>
                <select className="w-full px-4 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary text-on-surface dark:text-white appearance-none">
                   <option>Research Partnership</option>
                   <option>Industry Implementation</option>
                   <option>Government Pilot</option>
                   <option>Funding / Grant Support</option>
                   <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-on-surface-variant dark:text-gray-400 mb-1">Proposed Support / Message</label>
                <textarea rows={4} className="w-full px-4 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary text-on-surface dark:text-white resize-none" placeholder="Briefly describe how you'd like to collaborate..."></textarea>
              </div>
              
              <div className="flex flex-col gap-2 bg-surface-variant/30 dark:bg-gray-800/30 p-4 rounded-xl border border-outline-variant/50 dark:border-gray-700">
                 <label className="flex items-start gap-3 cursor-pointer">
                   <input type="checkbox" className="mt-1 w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer" />
                   <span className="text-sm text-on-surface-variant dark:text-gray-300">
                     I consent to share my information securely via this platform. Your request will be forwarded through the platform. The alumni or awardee can choose whether to respond.
                   </span>
                 </label>
              </div>
            </form>

          </div>

          <div className="p-4 border-t border-outline-variant dark:border-gray-800 bg-surface-container-low dark:bg-gray-800/50 flex justify-end gap-3">
             <button onClick={() => setShowRequestModal(false)} className="px-6 py-2.5 text-sm font-bold border border-outline-variant dark:border-gray-600 rounded-xl text-on-surface-variant dark:text-gray-300 hover:bg-surface-variant dark:hover:bg-gray-700">
               Cancel
             </button>
             <button onClick={() => setShowRequestModal(false)} className="px-6 py-2.5 text-sm font-bold bg-primary text-white rounded-xl hover:bg-primary/90 shadow-sm flex items-center gap-2">
               <span className="material-symbols-outlined text-[18px]">send</span> Send Collaboration Request
             </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-8">
        
        <header className="flex flex-col md:flex-row justify-between md:items-end gap-6 border-b border-outline-variant dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-3">Collaboration Hub</h1>
            <p className="text-base text-on-surface-variant dark:text-gray-400 max-w-3xl leading-relaxed">
               Connect with LPDP alumni and awardee projects that are open for responsible collaboration. Discover potential partnerships for research, policy, and community impact.
            </p>
          </div>
        </header>

        <div className="bg-primary/5 dark:bg-blue-900/20 border border-primary/20 dark:border-blue-800 rounded-xl p-5 shadow-sm text-sm text-on-surface-variant dark:text-gray-300 flex items-start gap-4">
          <span className="material-symbols-outlined text-primary dark:text-blue-400 mt-0.5">handshake</span>
          <div>
            <strong className="text-primary dark:text-blue-400 block mb-1">Collaboration Requests Are Safe & Secure</strong>
            Collaboration requests are handled through the platform. Personal email, phone number, and private contact details are not shown publicly. We strive to facilitate meaningful connections while protecting privacy.
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 shrink-0 space-y-6">
            <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-5 shadow-sm">
                <div className="mb-6">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant dark:text-gray-400">search</span>
                    <input 
                      type="text" 
                      placeholder="Search projects... (type 'noresult')" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl pl-10 pr-3 py-2 text-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              <h3 className="font-bold text-lg mb-4 text-on-surface dark:text-white">Filters</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase text-on-surface-variant dark:text-gray-500 mb-2 block">Collaboration Type</label>
                  <div className="space-y-2">
                    {['Research Partnership', 'Industry Pilot', 'Government Pilot', 'Community Implementation', 'Funding Support'].map(t => (
                      <label key={t} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer" />
                        <span className="text-sm text-on-surface dark:text-gray-300 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-outline-variant dark:border-gray-700">
                  <label className="text-xs font-bold uppercase text-on-surface-variant dark:text-gray-500 mb-2 block">Sector</label>
                  <select className="w-full px-3 py-2 bg-surface-container-low dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-lg text-sm text-on-surface dark:text-white">
                    <option>All Sectors</option>
                    <option>Health</option>
                    <option>Education</option>
                    <option>Green Energy</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-5 shadow-sm">
               <h3 className="font-bold text-sm mb-3 text-on-surface dark:text-white">Your Request Status</h3>
               <div className="space-y-2 text-sm text-on-surface-variant dark:text-gray-400">
                 <p className="flex justify-between items-center py-1 border-b border-outline-variant/50 dark:border-gray-700/50"><span>Sent</span> <span className="font-bold text-on-surface dark:text-white">0</span></p>
                 <p className="flex justify-between items-center py-1 border-b border-outline-variant/50 dark:border-gray-700/50"><span>Under Review</span> <span className="font-bold text-on-surface dark:text-white">0</span></p>
                 <p className="flex justify-between items-center py-1"><span>Accepted</span> <span className="font-bold text-on-surface dark:text-white">0</span></p>
               </div>
               <button className="w-full mt-4 text-xs font-bold text-primary dark:text-blue-400 hover:underline text-center">Login to track requests</button>
            </div>
          </div>

          {/* Main Grid */}
          <div className="flex-1 space-y-6">
            <div className="flex justify-between items-center bg-surface-container-low dark:bg-gray-800 p-2 rounded-xl border border-outline-variant dark:border-gray-700">
              <span className="text-sm font-medium text-on-surface-variant dark:text-gray-400 px-3">Showing 74 open projects</span>
              <div className="flex gap-2">
                <select className="text-sm bg-transparent border-none focus:ring-0 text-on-surface font-medium cursor-pointer dark:text-white">
                  <option>Sort by: Newest</option>
                  <option>Sort by: Most Relevant</option>
                </select>
              </div>
            </div>

            {searchQuery === 'noresult' ? (
              <EmptyState 
                icon="work_off"
                title="No Open Projects Found"
                message="There are currently no open collaboration projects matching your selected filters."
                suggestions={[
                  "Clear your filters to see more projects",
                  "Try a different sector or region",
                  "Create your own collaboration request to find partners"
                ]}
                primaryAction={{ label: 'Clear All Filters', onClick: () => setSearchQuery('') }}
                secondaryAction={{ label: 'Post a New Project', onClick: () => alert('Navigate to post project') }}
                note="New collaboration opportunities are approved and posted regularly."
              />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map((p, i) => (
                    <div key={i} className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col group">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded">{p.sector}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded border border-green-200 dark:border-green-800/50 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> {p.status}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-on-surface dark:text-white mb-2 leading-tight group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{p.title}</h3>
                      <div className="text-xs text-on-surface-variant dark:text-gray-500 mb-4 flex flex-col gap-1">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">person</span> {p.author}</span>
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">handshake</span> {p.type}</span>
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span> {p.region}</span>
                      </div>
                      
                      <p className="text-sm text-on-surface-variant dark:text-gray-300 mb-6 bg-surface-container-low dark:bg-gray-800 p-3 rounded-lg border border-outline-variant dark:border-gray-700/50">
                        "{p.desc}"
                      </p>
                      
                      <button onClick={() => handleRequest(p)} className="mt-auto w-full py-2.5 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 hover:bg-primary hover:text-white border border-primary/20 hover:border-primary font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">add_circle</span> Request Collaboration
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center mt-8">
                   <button className="px-6 py-2.5 rounded-full border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white font-bold text-sm hover:bg-surface-variant dark:hover:bg-gray-800 transition">
                     Load More Projects
                   </button>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
      {renderModal()}
    </div>
  );
}
