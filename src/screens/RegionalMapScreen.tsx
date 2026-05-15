import React from 'react';

export default function RegionalMapScreen() {
  return (
    <div className="w-full">
      <div className="bg-surface-container-lowest px-6 py-6 border-b border-outline-variant flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Regional Impact Map</h1>
          <p className="text-on-surface-variant max-w-2xl">Visualizing the geographical footprint of LPDP alumni contributions and education initiatives across the Indonesian archipelago.</p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          <button className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full font-data-label text-data-label border border-outline-variant whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            Data Layer: Education
          </button>
          <button className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full font-data-label text-data-label border border-outline-variant whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
            FY 2024
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col xl:flex-row">
        {/* Region Filter Sidebar */}
        <aside className="w-full xl:w-64 bg-surface-container-low border-r border-outline-variant p-4 flex-shrink-0">
          <p className="font-data-label text-data-label text-outline mb-4 uppercase tracking-tighter">Filter by Region</p>
          <div className="grid grid-cols-2 xl:grid-cols-1 gap-2">
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-on-primary font-semibold text-center transition-all">
              <span className="material-symbols-outlined">public</span>
              All Indonesia
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">explore</span>
              Sumatra
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">explore</span>
              Java
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">explore</span>
              Kalimantan
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">explore</span>
              Sulawesi
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">explore</span>
              Bali/Nusa Tenggara
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">explore</span>
              Maluku/Papua
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-variant text-on-surface-variant text-left transition-all">
              <span className="material-symbols-outlined">language</span>
              International
            </button>
          </div>
        </aside>

        {/* Map Centerpiece Area */}
        <div className="flex-1 p-6 relative bg-[radial-gradient(circle_at_2px_2px,#e2e8f0_1px,transparent_0)] bg-[size:24px_24px] overflow-hidden min-h-[500px]">
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-tertiary-container via-transparent to-transparent"></div>
          <div className="relative z-10 w-full h-full flex items-center justify-center min-h-[400px]">
            <img className="w-full max-h-[600px] object-contain drop-shadow-2xl rounded-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3yvK0Kiw7pvSsl54LU0rx-ZZJpwiQH214w3VvKPtP_tS4Yku6pnnuNFV-nRblqOIX6vkOCSw0CNscmnOa5b3-aIzYVTQmpADp1e_IyXrivJfWry1Li4SGvVgCKWCgYFoqIhFKup5HwHGTH-N_OMBmYHNc8etO200n-1kOMYV_ELLtMP0K4AW0yiW9A4guYbCKOX8jTa3T5hF5TTfQ2VWrjt497gREI3TPtngt8wOaRevR92qk6uMhbqklU7ZJh5oDB5-JeKG_TAY" alt="Indonesia Map Heatmap" />
            
            <div className="absolute bottom-[28%] right-[32%] group cursor-pointer">
              <div className="relative">
                <span className="flex h-6 w-6 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-6 w-6 bg-secondary"></span>
                </span>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-surface p-3 rounded-lg shadow-xl border border-outline-variant w-48 opacity-100 transition-all">
                  <p className="font-data-label text-data-label text-primary">East Nusa Tenggara (NTT)</p>
                  <p className="text-caption text-on-surface-variant">Active Spotlight</p>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-6 left-6 bg-surface/90 backdrop-blur-md p-4 rounded-xl border border-outline-variant shadow-sm max-w-xs">
            <p className="font-data-label text-data-label mb-2">Impact Intensity</p>
            <div className="flex items-center gap-1 mb-1">
              <div className="w-full h-2 bg-gradient-to-r from-surface-container-high via-tertiary-fixed-dim to-primary rounded-full"></div>
            </div>
            <div className="flex justify-between text-caption text-on-surface-variant">
              <span>Lower</span>
              <span>Higher</span>
            </div>
          </div>
        </div>

        {/* Regional Spotlight Panel (NTT) */}
        <aside className="w-full xl:w-96 bg-surface-container-lowest border-l border-outline-variant p-6 flex flex-shrink-0 flex-col gap-6">
          <div>
            <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-caption font-bold mb-3">REGION SPOTLIGHT</span>
            <h2 className="font-headline-md text-headline-md text-primary">East Nusa Tenggara (NTT)</h2>
            <p className="text-body-md text-on-surface-variant mt-2">Fostering resilience and literacy in the eastern frontier.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant">
              <p className="text-caption text-on-surface-variant uppercase font-bold">Alumni</p>
              <p className="font-display-lg text-[28px] text-primary">320</p>
              <p className="text-caption text-secondary font-bold">+12% YoY</p>
            </div>
            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant">
              <p className="text-caption text-on-surface-variant uppercase font-bold">Projects</p>
              <p className="font-display-lg text-[28px] text-primary">85</p>
              <p className="text-caption text-tertiary-container font-bold">+5 new</p>
            </div>
          </div>

          <div className="bg-surface border border-outline-variant rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="h-40 bg-surface-variant relative overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwfIA0PAHWNS8GLPOGzu8_rHH5lWXBC1k29mVBTJHkuQd5_OrLnElEVJNY4voJHk24IGkTi9-OsxhNOFnIS7N3DtxJg4SQTwxldOmL1xIpvhpc4qI16FMDG0thqSQXvw0io4Zk0-z3O3eo_IOoxunEqnGlITxk3fpuga7KedfBGKV7ecPvq2P1FKYqnkrN_coJetfMpApHP44VNrKZxkS98yVR5sv1tJ94EQuyOoL1GFY7bI01F2O_E4_oiN0aciB0ojuhJ_DqUN4" alt="Digital Literacy Training" />
              <div className="absolute top-2 right-2 bg-primary/80 backdrop-blur text-white px-2 py-1 rounded text-[10px] font-bold">FEATURED STORY</div>
            </div>
            <div className="p-4">
              <h3 className="font-data-label text-data-label text-primary mb-2">Digital Literacy Training for Rural Teachers in NTT</h3>
              <p className="text-caption text-on-surface-variant line-clamp-2 mb-4">Empowering 45 regional educators with modern pedagogical tools and software skills to bridge the digital divide.</p>
              <button className="text-primary font-bold text-caption flex items-center gap-1 hover:underline">
                Read Impact Story
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-auto pt-6">
            <button className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold hover:opacity-90 transition-opacity">
                View Regional Report
            </button>
            <button className="w-full border border-primary text-primary py-3 rounded-xl font-bold hover:bg-surface-container transition-colors">
                See Contribution Stories
            </button>
          </div>
        </aside>
      </div>

      {/* Mandatory Data Disclaimer */}
      <section className="bg-surface-container-highest px-6 py-8">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-6 items-center">
          <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
            <span className="material-symbols-outlined text-primary text-3xl">info</span>
          </div>
          <div>
            <p className="font-data-label text-data-label text-primary">Transparency Data Disclaimer</p>
            <p className="text-caption text-on-surface-variant mt-1">The data presented in this regional impact map is synchronized with the LPDP Integrated Information System. Figures reflect validated alumni contributions, scholarship disbursements, and community projects as of October 2024. Location data is aggregated at the provincial level to ensure individual privacy. LPDP Ministry of Finance is committed to the highest standards of data integrity and public accountability.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
