import React from 'react';

export default function DataExplorerScreen() {
  return (
    <div className="w-full">
      <div className="max-w-[1280px] mx-auto py-8">
        <section className="space-y-4 px-6 md:px-0 mb-8">
          <h1 className="font-display-lg text-display-lg text-primary">Contribution Data Explorer</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">Live searchable database of public value outputs and detailed records.</p>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-2xl overflow-hidden mx-6 md:mx-0">
          <div className="p-6 border-b border-outline-variant bg-surface-container-low">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                <input className="w-full pl-10 pr-4 py-2 bg-white border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary outline-none font-body-md" placeholder="Search by name, title, or sector..." type="text" />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <button className="flex-1 md:flex-none bg-white border border-outline-variant p-2 rounded-lg flex items-center justify-center gap-1 hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined text-[20px]">filter_list</span>
                  <span className="text-caption font-bold">Filter</span>
                </button>
                <button className="flex-1 md:flex-none bg-primary text-on-primary p-2 rounded-lg flex items-center justify-center gap-1 hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  <span className="text-caption font-bold">Export</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <select className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary font-body-md outline-none">
                <option>Year (All)</option>
                <option>2024</option>
                <option>2023</option>
              </select>
              <select className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary font-body-md outline-none">
                <option>Region (All)</option>
                <option>Jawa</option>
                <option>Sumatera</option>
                <option>NTT/NTB</option>
              </select>
              <select className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary font-body-md outline-none">
                <option>Sector (All)</option>
                <option>Education</option>
                <option>Health</option>
                <option>Technology</option>
              </select>
              <select className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary font-body-md outline-none">
                <option>Status (All)</option>
                <option>Verified</option>
                <option>Ongoing</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-center">
              <thead className="bg-surface-container-high border-b border-outline-variant">
                <tr>
                  <th className="px-6 py-4 font-data-label text-data-label text-primary uppercase">Contribution Project</th>
                  <th className="px-6 py-4 font-data-label text-data-label text-primary uppercase">Contributor</th>
                  <th className="px-6 py-4 font-data-label text-data-label text-primary uppercase">Region</th>
                  <th className="px-6 py-4 font-data-label text-data-label text-primary uppercase">Sector</th>
                  <th className="px-6 py-4 font-data-label text-data-label text-primary uppercase">Type</th>
                  <th className="px-6 py-4 font-data-label text-data-label text-primary uppercase">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                <tr className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-data-label text-on-surface">Digital Literacy in NTT</div>
                    <div className="font-caption text-caption text-on-surface-variant">Lighthouse Project 2024</div>
                  </td>
                  <td className="px-6 py-5 font-body-md text-on-surface-variant">Alumni Chapter NTT</td>
                  <td className="px-6 py-5 font-data-tabular">East Nusa Tenggara</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-surface-container-high rounded text-primary text-[10px] font-bold uppercase">Education</span>
                  </td>
                  <td className="px-6 py-5 font-data-tabular">Community Dev</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1 text-on-tertiary-container">
                      <span className="material-symbols-outlined text-[16px] text-green-600">verified</span>
                      <span className="font-data-label text-caption text-green-600">Verified</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-data-label text-on-surface">Health Research: Malaria 2.0</div>
                    <div className="font-caption text-caption text-on-surface-variant">Grant ID: LPDP-7729</div>
                  </td>
                  <td className="px-6 py-5 font-body-md text-on-surface-variant">Dr. Linda K.</td>
                  <td className="px-6 py-5 font-data-tabular">Papua / National</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-surface-container-high rounded text-primary text-[10px] font-bold uppercase">Health</span>
                  </td>
                  <td className="px-6 py-5 font-data-tabular">Scientific Research</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1 text-on-tertiary-container">
                      <span className="material-symbols-outlined text-[16px] text-green-600">verified</span>
                      <span className="font-data-label text-caption text-green-600">Verified</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-data-label text-on-surface">AI Workshop for SME</div>
                    <div className="font-caption text-caption text-on-surface-variant">Voluntary Contribution</div>
                  </td>
                  <td className="px-6 py-5 font-body-md text-on-surface-variant">Maya S.</td>
                  <td className="px-6 py-5 font-data-tabular">Jawa Barat</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-surface-container-high rounded text-primary text-[10px] font-bold uppercase">Technology</span>
                  </td>
                  <td className="px-6 py-5 font-data-tabular">Knowledge Share</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1 text-on-surface-variant text-warning">
                      <span className="material-symbols-outlined text-[16px] text-orange-500">pending</span>
                      <span className="font-data-label text-caption text-orange-500">Pending Ref</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors group border-b border-outline-variant">
                  <td className="px-6 py-5">
                    <div className="font-data-label text-on-surface">Mangrove Restoration Dashboard</div>
                    <div className="font-caption text-caption text-on-surface-variant">Coastal resilience initiative</div>
                  </td>
                  <td className="px-6 py-5 font-body-md text-on-surface-variant">Dian Sastrowardoyo</td>
                  <td className="px-6 py-5 font-data-tabular">East Kalimantan</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-surface-container-high rounded text-primary text-[10px] font-bold uppercase">Environment</span>
                  </td>
                  <td className="px-6 py-5 font-data-tabular">Community Project</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1 text-on-tertiary-container">
                      <span className="material-symbols-outlined text-[16px] text-primary-container">sync</span>
                      <span className="font-data-label text-caption text-primary-container">Ongoing</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-outline-variant flex items-center justify-between">
            <span className="font-caption text-caption text-on-surface-variant">Showing 1-4 of 12,450 records</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-outline-variant rounded-lg disabled:opacity-50 text-caption font-bold hover:bg-surface-container">Previous</button>
              <button className="px-4 py-2 bg-primary text-on-primary rounded-lg text-caption font-bold">1</button>
              <button className="px-4 py-2 border border-outline-variant rounded-lg text-caption font-bold hover:bg-surface-container">2</button>
              <button className="px-4 py-2 border border-outline-variant rounded-lg text-caption font-bold hover:bg-surface-container">Next</button>
            </div>
          </div>
        </section>

        {/* Global Distribution Map Preview included in explorer for context */}
        <section className="mt-12 px-6 md:px-0">
           <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl flex flex-col md:flex-row gap-6 shadow-sm items-center">
             <div className="md:w-1/3">
                 <h3 className="font-headline-md text-primary mb-2">Want to see regional overlays?</h3>
                 <p className="text-body-md text-on-surface-variant mb-4">You can visualize these data points on our interactive Regional Impact Map for geospatial analysis.</p>
                 <button className="bg-surface-container-high text-primary px-6 py-2 rounded-lg font-bold border border-outline-variant hover:bg-surface-variant transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined">map</span> View on Map
                 </button>
             </div>
             <div className="md:w-2/3 h-48 bg-slate-100 rounded-xl relative overflow-hidden border border-outline-variant/50">
               <img className="w-full h-full object-cover opacity-40 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPMfisO_bBevS9V-PZZ_3Nu0usJDPMuDV4H5vQ1Mzj9iLgPZWjxfX0WPV459vxuyFpgH8ktcRwUCJvdOq3YIgsx15UtjOPy3Cydovqdz1xK53dHu11up3tIGzKfNrtZy5_VXZKLUvUzHGRw9rfzgIyj50hoTubS6n5MmlqLTGmsqvpX2QzU98BQmGBo-VHJgo71Wr9pLRd_-U9U9SUFgBJFgqn40he4Zka88hOfmq5ZEGPIJsJek8IIVuPQMzl4rrnvFd9tVf9r7A" alt="Map Preview" />
             </div>
           </div>
        </section>

      </div>
    </div>
  );
}
