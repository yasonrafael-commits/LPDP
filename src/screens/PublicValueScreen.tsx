import React from 'react';

export default function PublicValueScreen() {
  return (
    <div className="w-full">
      <div className="max-w-[1280px] mx-auto py-8">
        <section className="space-y-2 mb-8 px-6 md:px-0">
          <h1 className="font-display-lg text-display-lg text-primary">Public Value & Contribution Portal</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">Comprehensive access to LPDP's national impact data. Explore our funding distributions, alumni contributions, and annual reports through an open data framework designed for institutional accountability.</p>
        </section>

        {/* Download Public Value Reports */}
        <section className="mb-12 px-6 md:px-0">
          <div className="flex justify-between items-end mb-6">
            <h2 className="font-headline-lg text-headline-lg text-primary">Public Value Reports</h2>
            <a className="text-primary font-bold hover:underline flex items-center gap-1" href="#">View Archive <span className="material-symbols-outlined">arrow_forward</span></a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 group relative bg-white rounded-xl p-8 border border-outline-variant shadow-sm hover:shadow-md transition-all cursor-pointer">
              <div className="flex flex-col h-full justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-secondary font-bold">
                    <span className="material-symbols-outlined">auto_graph</span>
                    <span className="font-caption text-caption tracking-widest uppercase">Flagship Publication</span>
                  </div>
                  <h3 className="font-headline-lg text-headline-lg text-primary">2023 Annual Summary: National Resilience</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">A comprehensive analysis of scholarship outcomes across all sectors, highlighting economic contributions totaling 2.4T IDR in indirect social value.</p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="font-data-label text-data-label text-on-surface-variant">PDF • 42.5 MB • 128 Pages</span>
                  <span className="material-symbols-outlined bg-primary text-on-primary p-3 rounded-full group-hover:scale-110 transition-transform">download</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 bg-white rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">public</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">Regional Impact</h3>
                <p className="font-caption text-caption text-on-surface-variant">Deep dive into distribution and community-level results across 38 provinces.</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-primary font-bold">
                <span className="font-data-label">Download Report</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>

            <div className="md:col-span-4 bg-white rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">science</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">Research & Innovation</h3>
                <p className="font-caption text-caption text-on-surface-variant">Analysis of 400+ patents and 1,200 peer-reviewed journals published by alumni.</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-primary font-bold">
                <span className="font-data-label">Download Report</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>

            <div className="md:col-span-4 bg-white rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">Alumni Stories</h3>
                <p className="font-caption text-caption text-on-surface-variant">Qualitative narratives of leadership and change-making in rural Indonesia.</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-primary font-bold">
                <span className="font-data-label">Download Report</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>

            <div className="md:col-span-4 bg-white rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">Public Trust</h3>
                <p className="font-caption text-caption text-on-surface-variant">Audit results, governance transparency, and organizational health reports.</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-primary font-bold">
                <span className="font-data-label">Download Report</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contribution Data Explorer summary */}
        <section className="bg-surface border border-outline-variant rounded-2xl p-8 mb-12 mx-6 md:mx-0 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">Contribution Data Explorer</h2>
              <p className="text-on-surface-variant font-body-md">Real-time filtering of funding and impact data.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-surface-container-high border border-outline-variant rounded-lg font-data-label flex items-center gap-2 hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">filter_list</span> Filters
              </button>
              <button className="px-4 py-2 bg-primary text-on-primary rounded-lg font-data-label flex items-center gap-2 hover:bg-primary-container transition-colors">
                <span className="material-symbols-outlined">export_notes</span> Export CSV
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 mb-4">
            <div className="flex flex-col gap-1">
              <label className="font-caption text-on-surface-variant px-1">Fiscal Year</label>
              <select className="bg-surface-container-lowest border border-outline-variant rounded-lg p-2 font-data-tabular outline-none">
                <option>2023</option>
                <option>2022</option>
                <option>2021</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-caption text-on-surface-variant px-1">Region</label>
              <select className="bg-surface-container-lowest border border-outline-variant rounded-lg p-2 font-data-tabular outline-none">
                <option>All Regions</option>
                <option>Java</option>
                <option>Sumatra</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-caption text-on-surface-variant px-1">Sector</label>
              <select className="bg-surface-container-lowest border border-outline-variant rounded-lg p-2 font-data-tabular outline-none">
                <option>All Sectors</option>
                <option>Education</option>
                <option>Technology</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-caption text-on-surface-variant px-1">Contribution Type</label>
              <select className="bg-surface-container-lowest border border-outline-variant rounded-lg p-2 font-data-tabular outline-none">
                <option>Scholarship</option>
                <option>Research Grant</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-outline-variant">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-surface-container-high text-on-surface font-data-label">
                  <th className="p-4 border-b border-outline-variant">Batch / Year</th>
                  <th className="p-4 border-b border-outline-variant">Region</th>
                  <th className="p-4 border-b border-outline-variant">Sector</th>
                  <th className="p-4 border-b border-outline-variant">Contribution Type</th>
                  <th className="p-4 border-b border-outline-variant">Allocation (IDR)</th>
                  <th className="p-4 border-b border-outline-variant">Status</th>
                </tr>
              </thead>
              <tbody className="font-data-tabular text-on-surface">
                <tr className="hover:bg-surface-container-low transition-colors border-b border-outline-variant">
                  <td className="p-4">Batch 1 - 2023</td>
                  <td className="p-4">East Java</td>
                  <td className="p-4">Renewable Energy</td>
                  <td className="p-4">Research Grant</td>
                  <td className="p-4">4.2 Billion</td>
                  <td className="p-4"><span className="px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-[12px] font-bold">Active</span></td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors border-b border-outline-variant">
                  <td className="p-4">Batch 2 - 2023</td>
                  <td className="p-4">West Papua</td>
                  <td className="p-4">Health Informatics</td>
                  <td className="p-4">Scholarship</td>
                  <td className="p-4">1.8 Billion</td>
                  <td className="p-4"><span className="px-2 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full text-[12px] font-bold">Disbursing</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Feedback & Ethics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-6 md:px-0">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 space-y-6 shadow-sm">
            <div className="space-y-1">
              <h2 className="font-headline-lg text-headline-lg text-primary">Contribution Feedback</h2>
              <p className="text-on-surface-variant font-body-md">Help us improve data transparency. Your feedback directly impacts how we display national contribution metrics.</p>
            </div>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-data-label text-on-surface">Full Name</label>
                  <input className="w-full border border-outline-variant rounded-lg p-3 bg-surface-bright focus:ring-2 focus:ring-primary outline-none" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-1">
                  <label className="font-data-label text-on-surface">Email Address</label>
                  <input className="w-full border border-outline-variant rounded-lg p-3 bg-surface-bright focus:ring-2 focus:ring-primary outline-none" placeholder="john@example.com" type="email" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-data-label text-on-surface">Detailed Suggestions</label>
                <textarea className="w-full border border-outline-variant rounded-lg p-3 bg-surface-bright focus:ring-2 focus:ring-primary outline-none" placeholder="What other data would you like to see?" rows={4}></textarea>
              </div>
              <button className="w-full bg-primary text-on-primary font-bold py-3 rounded-xl hover:opacity-90 transition-all" type="submit">Submit Transparency Feedback</button>
            </form>
          </section>

          <section className="bg-primary text-on-primary rounded-2xl p-8 flex flex-col justify-between shadow-md">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-tertiary-fixed">gavel</span>
                <h2 className="font-headline-lg text-headline-lg text-on-primary">Data Ethics & Privacy</h2>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-tertiary-fixed mt-1">lock</span>
                  <div>
                    <h4 className="font-data-label tracking-wide">Anonymized Insights</h4>
                    <p className="font-caption text-on-primary/80 mt-1 leading-relaxed">All individual beneficiary data is anonymized to protect personal privacy while maintaining macro-level reporting accuracy.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-tertiary-fixed mt-1">verified</span>
                  <div>
                    <h4 className="font-data-label tracking-wide">Verification Cycle</h4>
                    <p className="font-caption text-on-primary/80 mt-1 leading-relaxed">Contribution data undergoes a quarterly audit by the Ministry of Finance before being pushed to the public portal.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-tertiary-fixed mt-1">error</span>
                  <div>
                    <h4 className="font-data-label tracking-wide">Data Limitations</h4>
                    <p className="font-caption text-on-primary/80 mt-1 leading-relaxed">Real-time data reflects disbursed funds only; allocated but not yet disbursed funds are marked as 'Pending' in detailed views.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 p-4 bg-on-primary/10 rounded-xl border border-on-primary/20">
              <p className="font-caption flex items-center gap-2 opacity-90">
                <span className="material-symbols-outlined">info</span>
                Read our full Open Data Policy and Governance Framework.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
