import React from 'react';

export default function ResearchImpactScreen() {
  return (
    <div className="w-full">
      <div className="max-w-[1280px] mx-auto py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 px-6 md:px-0">
          <div>
            <nav className="flex text-caption text-on-surface-variant gap-2 mb-2">
              <span>Dashboard</span>
              <span>/</span>
              <span className="text-primary font-semibold">Research Impact</span>
            </nav>
            <h1 className="font-display-lg text-display-lg text-primary">Research Funding & Knowledge Contribution</h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl">Visualizing the academic and socio-economic value generated through LPDP-funded research initiatives and alumni contributions.</p>
          </div>
          <div className="flex gap-3">
            <button className="border border-primary text-primary px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
              Filter View
            </button>
            <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold flex items-center gap-2 active:opacity-90">
              <span className="material-symbols-outlined">share</span>
              Export Dashboard
            </button>
          </div>
        </div>

        <div className="px-6 md:px-0">
          {/* Bento Grid: Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-surface-container rounded-lg">science</span>
                <span className="text-caption text-tertiary-container bg-tertiary-fixed px-2 py-1 rounded">+12% YoY</span>
              </div>
              <p className="text-caption text-on-surface-variant mb-1 font-bold">Research Projects</p>
              <h3 className="text-headline-lg font-data-label text-primary text-3xl font-bold">4,281</h3>
              <p className="text-caption text-outline mt-2">Active & Completed Initiatives</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-surface-container rounded-lg">library_books</span>
                <span className="text-caption text-tertiary-container bg-tertiary-fixed px-2 py-1 rounded">+8.4%</span>
              </div>
              <p className="text-caption text-on-surface-variant mb-1 font-bold">Publications</p>
              <h3 className="text-headline-lg font-data-label text-primary text-3xl font-bold">12,504</h3>
              <p className="text-caption text-outline mt-2">Scopus & SINTA Indexed Journals</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-surface-container rounded-lg">gavel</span>
                <span className="text-caption text-on-secondary-fixed-variant bg-secondary-fixed px-2 py-1 rounded">+15.2%</span>
              </div>
              <p className="text-caption text-on-surface-variant mb-1 font-bold">Policy Briefs</p>
              <h3 className="text-headline-lg font-data-label text-primary text-3xl font-bold">892</h3>
              <p className="text-caption text-outline mt-2">Implemented in Ministry Strategic Plans</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-primary p-2 bg-surface-container rounded-lg">lightbulb</span>
                <span className="text-caption text-tertiary-container bg-tertiary-fixed px-2 py-1 rounded">+4 new</span>
              </div>
              <p className="text-caption text-on-surface-variant mb-1 font-bold">Intellectual Property</p>
              <h3 className="text-headline-lg font-data-label text-primary text-3xl font-bold">347</h3>
              <p className="text-caption text-outline mt-2">Patents, Copyrights & Trademarks</p>
            </div>
          </div>

          {/* Analysis Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Research Outputs Chart (Simulated) */}
            <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl border border-outline-variant">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="font-headline-md text-primary">Research Outputs by Field</h3>
                  <p className="text-body-md text-on-surface-variant">Distribution of scientific contribution across priority sectors.</p>
                </div>
                <select className="bg-surface border border-outline-variant rounded-lg text-caption font-semibold px-4 py-2 outline-none">
                  <option>Last 5 Years</option>
                  <option>Current Year</option>
                </select>
              </div>
              <div className="flex items-end gap-4 h-64">
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-primary-container rounded-t-lg" style={{ height: '85%' }}></div>
                  <span className="text-caption font-bold text-primary">Health</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-on-tertiary-container rounded-t-lg" style={{ height: '65%' }}></div>
                  <span className="text-caption font-bold text-primary">Economy</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-primary-container rounded-t-lg" style={{ height: '45%' }}></div>
                  <span className="text-caption font-bold text-primary">Energy</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-on-tertiary-container rounded-t-lg" style={{ height: '90%' }}></div>
                  <span className="text-caption font-bold text-primary">Tech</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-primary-container rounded-t-lg" style={{ height: '30%' }}></div>
                  <span className="text-caption font-bold text-primary">Maritime</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-on-tertiary-container rounded-t-lg" style={{ height: '55%' }}></div>
                  <span className="text-caption font-bold text-primary">Edu</span>
                </div>
              </div>
            </div>

            {/* Impact Type Card */}
            <div className="bg-primary text-on-primary p-8 rounded-xl flex flex-col">
              <h3 className="font-headline-md mb-2">Research Impact Type</h3>
              <p className="text-body-md opacity-80 mb-8">Classification of how knowledge translates to public value.</p>
              <div className="space-y-6 flex-1">
                <div>
                  <div className="flex justify-between text-caption mb-2">
                    <span>Academic (Citations)</span>
                    <span>42%</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-tertiary-fixed h-full" style={{ width: '42%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-caption mb-2">
                    <span>Policy Impact</span>
                    <span>28%</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-tertiary-fixed h-full" style={{ width: '28%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-caption mb-2">
                    <span>Community Development</span>
                    <span>20%</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-tertiary-fixed h-full" style={{ width: '20%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-caption mb-2">
                    <span>Industrial Application</span>
                    <span>10%</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-tertiary-fixed h-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Verification System Section */}
          <div className="bg-surface-container-high p-8 rounded-xl border border-outline-variant mb-8">
            <div className="flex items-center gap-4 mb-8">
              <span className="material-symbols-outlined text-primary text-4xl">verified_user</span>
              <div>
                <h2 className="font-headline-md text-primary">Contribution Verification System</h2>
                <p className="text-body-md text-on-surface-variant">Ensuring data integrity through a multi-stage validation workflow.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant relative mt-3 md:mt-0">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold">1</div>
                <h4 className="font-bold text-primary mb-2">Self-Reported</h4>
                <p className="text-caption text-on-surface-variant">Researchers and alumni upload metadata and initial evidence through the portal.</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant relative mt-3 md:mt-0">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold">2</div>
                <h4 className="font-bold text-primary mb-2">Institutional</h4>
                <p className="text-caption text-on-surface-variant">Verification from partner universities or host organizations to confirm affiliation.</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant relative mt-3 md:mt-0">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold">3</div>
                <h4 className="font-bold text-primary mb-2">Public Evidence</h4>
                <p className="text-caption text-on-surface-variant">System-wide cross-check against global research databases (Scopus, ORCID, WIPO).</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant relative mt-3 md:mt-0">
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold">4</div>
                <h4 className="font-bold text-primary mb-2">Admin Review</h4>
                <p className="text-caption text-on-surface-variant">Final audit by the LPDP Monitoring & Evaluation team for financial alignment.</p>
              </div>
            </div>
          </div>

          {/* Impact Story Module */}
          <div className="relative bg-primary overflow-hidden rounded-xl h-96 flex items-center mb-8 border border-outline-variant">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover opacity-30 grayscale mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDELBY_nUq2DFRUQtb-L4OpED_fyJ-sKqudU2FgUwI-uNxB4ULo7Jx1E3XNImQpBRTUhHCi4fstgG3ZNz-9v_L_gqotlBK1D6KalknZn1fZxoAshJwF3OTFXyqh_kA22CN7XDJu4DDKyk6FQ8GBgc2l8k61UNJ19RixFJUUH8WRlt-AfeAtWh0JAB_qD-ObZC42CqaXeogtggv2thw_DmCtVE9n16s8khQ2yEH3wpsi2rrOAhN3RHg4qW0oU8X2hOQ475rB7Kd9Gjo" alt="Researcher in lab" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
            </div>
            <div className="relative z-10 w-full max-w-2xl px-8 md:px-12">
              <span className="text-caption font-bold text-tertiary-fixed uppercase tracking-widest mb-4 block">Impact Spotlight</span>
              <h2 className="font-display-lg text-on-primary mb-6">Developing Low-Cost Diagnostic Tools for Rural Health</h2>
              <p className="text-body-lg text-on-primary/90 mb-8">LPDP Research Grant #2023-A01 has led to a patent-pending portable diagnostic device currently being piloted in 12 remote provinces.</p>
              <button className="bg-on-primary text-primary px-8 py-3 rounded-lg font-bold hover:bg-surface-bright transition-colors">
                Read Full Impact Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
