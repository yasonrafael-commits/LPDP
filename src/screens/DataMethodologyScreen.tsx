import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function DataMethodologyScreen() {
  const { language } = useLanguage();
  const isEn = language === 'EN';

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1000px] mx-auto space-y-12">
        
        <header className="border-b border-outline-variant dark:border-gray-800 pb-8 text-center md:text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">
            {isEn ? 'Data Methodology' : 'Metodologi Data'}
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 max-w-3xl">
            {isEn ? 'Understand how transparency data is collected, verified, categorized, updated, and displayed.' : 'Pahami bagaimana data transparansi dikumpulkan, diverifikasi, dikategorikan, diperbarui, dan ditampilkan.'}
          </p>
        </header>

        <section>
          <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-6 flex items-center gap-3">
             <span className="material-symbols-outlined text-primary dark:text-[#60A5FA]">source</span>
             {isEn ? '1. Data Sources' : '1. Sumber Data'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              isEn ? 'LPDP institutional records' : 'Catatan institusi LPDP',
              isEn ? 'Alumni self-reported updates' : 'Pembaruan mandiri alumni',
              isEn ? 'Awardee academic reports' : 'Laporan akademik awardee',
              isEn ? 'CPB transition reports' : 'Laporan transisi CPB',
              isEn ? 'Research profile sync' : 'Sinkronisasi profil riset',
              isEn ? 'ORCID / Scopus data' : 'Data ORCID / Scopus',
              isEn ? 'Contribution reports' : 'Laporan kontribusi',
              isEn ? 'Admin-reviewed documents' : 'Dokumen tinjauan admin',
            ].map((source, i) => (
              <div key={i} className="bg-surface border border-outline-variant dark:bg-gray-800/50 dark:border-gray-700 p-4 rounded-xl text-sm font-medium text-on-surface dark:text-gray-300 shadow-sm flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#D4AF37]">check_circle</span>
                <span className="leading-tight">{source}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-6 flex items-center gap-3">
             <span className="material-symbols-outlined text-green-600 dark:text-green-500">verified</span>
             {isEn ? '2. Verification Labels' : '2. Label Verifikasi'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-low dark:bg-gray-800/30 p-5 rounded-2xl border border-outline-variant dark:border-gray-700">
               <h4 className="font-bold text-sm text-green-600 dark:text-green-400 mb-2 flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">verified</span> Verified</h4>
               <p className="text-xs text-on-surface-variant dark:text-gray-400">{isEn ? 'Data has been reviewed and approved by LPDP administration against official records.' : 'Data telah ditinjau dan disetujui oleh administrasi LPDP dengan catatan resmi.'}</p>
            </div>
            <div className="bg-surface-container-low dark:bg-gray-800/30 p-5 rounded-2xl border border-outline-variant dark:border-gray-700">
               <h4 className="font-bold text-sm text-blue-600 dark:text-blue-400 mb-2 flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">person</span> Self-Reported</h4>
               <p className="text-xs text-on-surface-variant dark:text-gray-400">{isEn ? 'Information provided directly by the alumni, pending formal verification if required for official impact metrics.' : 'Informasi yang diberikan langsung oleh alumni, menunggu verifikasi formal jika diperlukan untuk metrik dampak resmi.'}</p>
            </div>
            <div className="bg-surface-container-low dark:bg-gray-800/30 p-5 rounded-2xl border border-outline-variant dark:border-gray-700">
               <h4 className="font-bold text-sm text-orange-600 dark:text-orange-400 mb-2 flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">pending_actions</span> Under Review</h4>
               <p className="text-xs text-on-surface-variant dark:text-gray-400">{isEn ? 'Data or documents have been submitted and are currently in the queue for manual review by the verification team.' : 'Data atau dokumen telah dikirimkan dan saat ini dalam antrean untuk peninjauan manual oleh tim verifikasi.'}</p>
            </div>
            <div className="bg-surface-container-low dark:bg-gray-800/30 p-5 rounded-2xl border border-outline-variant dark:border-gray-700">
               <h4 className="font-bold text-sm text-purple-600 dark:text-purple-400 mb-2 flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">gavel</span> Consent-Based</h4>
               <p className="text-xs text-on-surface-variant dark:text-gray-400">{isEn ? 'Personal identifiable information is displayed because the data owner explicitly granted permission via the privacy settings.' : 'Informasi identitas pribadi ditampilkan karena pemilik data secara eksplisit memberikan izin melalui pengaturan privasi.'}</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-6 flex items-center gap-3">
             <span className="material-symbols-outlined text-primary dark:text-[#60A5FA]">account_tree</span>
             {isEn ? '3. Data Processing Flow' : '3. Alur Pemrosesan Data'}
          </h2>
          <div className="bg-surface dark:bg-gray-800/50 p-6 md:p-8 rounded-2xl border border-outline-variant dark:border-gray-700">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
              <div className="flex flex-col items-center gap-2 flex-1">
                 <div className="w-12 h-12 bg-primary/10 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-primary dark:text-[#60A5FA]">
                   <span className="material-symbols-outlined">upload</span>
                 </div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Data Submitted' : 'Data Dikirim'}</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant/50 rotate-90 md:rotate-0">arrow_forward</span>
              
              <div className="flex flex-col items-center gap-2 flex-1">
                 <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400">
                   <span className="material-symbols-outlined">rule</span>
                 </div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Admin Review' : 'Tinjauan Admin'}</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant/50 rotate-90 md:rotate-0">arrow_forward</span>
              
              <div className="flex flex-col items-center gap-2 flex-1">
                 <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400">
                   <span className="material-symbols-outlined">shield_lock</span>
                 </div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Privacy Check' : 'Pemeriksaan Privasi'}</p>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant/50 rotate-90 md:rotate-0">arrow_forward</span>

              <div className="flex flex-col items-center gap-2 flex-1">
                 <div className="w-12 h-12 bg-primary dark:bg-[#60A5FA] rounded-full flex items-center justify-center text-white dark:text-gray-900">
                   <span className="material-symbols-outlined">dashboard</span>
                 </div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Dashboard Update' : 'Pembaruan Dashboard'}</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-6 flex items-center gap-3">
             <span className="material-symbols-outlined text-primary dark:text-[#60A5FA]">policy</span>
             {isEn ? '4. Public Data Rules' : '4. Aturan Data Publik'}
          </h2>
          <div className="space-y-4 text-sm text-on-surface-variant dark:text-gray-400">
            <p>• {isEn ? 'Public users see aggregated and consent-based information.' : 'Pengguna publik melihat informasi agregat dan berbasis persetujuan.'}</p>
            <p>• {isEn ? 'Private data is hidden by default to ensure alumni security and privacy.' : 'Data pribadi disembunyikan secara default untuk memastikan keamanan dan privasi alumni.'}</p>
            <p>• {isEn ? 'Sensitive personal data (like ID numbers, exact addresses, salary details) is never shown publicly.' : 'Data pribadi sensitif (seperti NIK, alamat lengkap, detail gaji) tidak pernah ditampilkan ke publik.'}</p>
            <p>• {isEn ? 'Individual profiles require explicit consent from the data owner to be featured in the public dashboard or open directories.' : 'Profil individu memerlukan persetujuan eksplisit dari pemilik data untuk ditampilkan dalam dashboard publik.'}</p>
            <p>• {isEn ? 'Public data should not be used for shaming, ranking, or unauthorized external profiling.' : 'Data publik tidak boleh digunakan untuk mempermalukan, mengurutkan, atau profiling eksternal yang tidak sah.'}</p>
          </div>
        </section>

        <div className="pt-8 border-t border-outline-variant dark:border-gray-800 flex flex-wrap gap-4">
           <button className="flex items-center gap-2 px-5 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition shadow-sm">
             <span className="material-symbols-outlined text-[20px]">download</span>
             {isEn ? 'Download Data Methodology PDF' : 'Unduh PDF Metodologi Data'}
           </button>
           <button className="flex items-center gap-2 px-5 py-3 bg-surface text-on-surface dark:bg-gray-800 dark:text-white font-bold rounded-xl border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-700 transition">
             {isEn ? 'Download Data Dictionary' : 'Unduh Kamus Data'}
           </button>
        </div>

      </div>
    </div>
  );
}
