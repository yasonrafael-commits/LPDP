import React from 'react';

export default function SettingsScreen() {
  return (
    <div className="w-full bg-background min-h-screen">
      <div className="max-w-[1280px] mx-auto py-8">
        <section className="px-6 md:px-0 mb-8">
          <h1 className="font-display-lg text-display-lg text-primary mb-2">Data Privacy & Consent Settings</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
             Manage how your scholarship data and impact metrics are utilized across the Observatory and public reporting according to the PDP Law.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 md:px-0">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-surface border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-outline-variant">
                <h3 className="font-headline-md text-headline-md text-primary">Public Observatory Display</h3>
                <p className="text-caption text-on-surface-variant mt-1">Control visibility of your profile on the public LPDP Alumni Map.</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-data-label text-data-label text-on-surface">Anonymous Aggregation (Mandatory)</p>
                    <p className="text-caption text-on-surface-variant mt-1">Your funding outcome is grouped by sector/region without revealing PII.</p>
                  </div>
                  <div className="w-12 h-6 bg-primary rounded-full relative opacity-50 cursor-not-allowed">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                  </div>
                </div>
                <div className="h-px bg-outline-variant w-full"></div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-data-label text-data-label text-on-surface">Highlight Profile</p>
                    <p className="text-caption text-on-surface-variant mt-1">Allow your name, university, and current role to appear on the Regional Impact Map.</p>
                  </div>
                  <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-outline-variant">
                <h3 className="font-headline-md text-headline-md text-primary">Research & Patent Syndication</h3>
                <p className="text-caption text-on-surface-variant mt-1">Govern how your academic outputs are linked to LPDP's national impact report.</p>
              </div>
              <div className="p-6 space-y-6">
                 <div className="p-4 bg-surface-container-high rounded-xl border border-outline-variant flex items-center gap-4">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-primary font-data-label shadow">iD</div>
                   <div className="flex-1">
                     <p className="font-data-label font-bold text-on-surface">ORCID iD Integration</p>
                     <p className="text-caption text-on-surface-variant">Connected: 0000-0002-1825-0097</p>
                   </div>
                   <button className="text-primary font-bold text-caption bg-white px-4 py-2 border border-outline-variant rounded-lg">Unlink</button>
                 </div>
                 
                 <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-data-label text-data-label text-on-surface">Auto-Sync Publications</p>
                    <p className="text-caption text-on-surface-variant mt-1">Automatically pull new Scopus/SINTA indexed papers into the Transparency Center.</p>
                  </div>
                  <div className="w-12 h-6 bg-surface-container-highest rounded-full relative cursor-pointer border border-outline-variant">
                    <div className="w-4 h-4 bg-outline rounded-full absolute left-1 top-1"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-outline-variant flex justify-between items-center">
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary">Consent History Archive</h3>
                  <p className="text-caption text-on-surface-variant mt-1">Audit log of your data sharing agreements.</p>
                </div>
                <button className="text-primary font-bold text-caption flex items-center gap-1 hover:underline">
                  Download JSON
                </button>
              </div>
              <div className="p-0">
                <table className="w-full text-center">
                  <thead className="bg-surface-container-low border-b border-outline-variant">
                    <tr>
                      <th className="px-6 py-3 font-caption text-on-surface-variant uppercase">Date</th>
                      <th className="px-6 py-3 font-caption text-on-surface-variant uppercase">Policy Version</th>
                      <th className="px-6 py-3 font-caption text-on-surface-variant uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                     <tr className="hover:bg-surface-container transition-colors">
                       <td className="px-6 py-3 font-data-tabular">2024-01-15</td>
                       <td className="px-6 py-3 font-data-tabular">PDP-Compliance-v2.1</td>
                       <td className="px-6 py-3 font-data-tabular text-green-600 font-bold">Consented</td>
                     </tr>
                     <tr className="hover:bg-surface-container transition-colors">
                       <td className="px-6 py-3 font-data-tabular">2022-08-10</td>
                       <td className="px-6 py-3 font-data-tabular">Initial Grant Agreement</td>
                       <td className="px-6 py-3 font-data-tabular text-green-600 font-bold">Consented (Mandatory)</td>
                     </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button className="px-6 py-3 font-bold text-primary rounded-xl hover:bg-surface-container transition-colors">Discard Changes</button>
              <button className="px-6 py-3 font-bold text-on-primary bg-primary rounded-xl hover:bg-primary-container transition-colors shadow">Save Preferences</button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
             <div className="bg-surface-container border border-outline-variant rounded-2xl p-6">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined">shield_lock</span>
                </div>
                <h4 className="font-headline-md text-primary mb-2">Our Privacy Promise</h4>
                <p className="text-body-md text-on-surface-variant mb-4">
                  LPDP strictly adheres to Indonesia's Personal Data Protection (PDP) Law. Your raw academic records and financial disbursements are never sold or shared with commercial 3rd parties.
                </p>
                <a className="text-primary font-bold flex items-center gap-1 hover:underline" href="#">
                  Read our full policy <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </a>
             </div>

             <div className="bg-error-container text-on-error-container border border-error/20 rounded-2xl p-6">
                <h4 className="font-data-label font-bold mb-2">Data Deletion Request</h4>
                <p className="text-caption mb-4">
                  You hold the right to be forgotten after your mandatory contribution bond period ends. Requesting account deletion will sever your profile from the public observatory map.
                </p>
                <button className="w-full mt-2 font-bold px-4 py-2 border border-error text-error rounded-lg flex items-center justify-center gap-2 hover:bg-error hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[18px]">delete_forever</span>
                  Initiate Deletion
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
