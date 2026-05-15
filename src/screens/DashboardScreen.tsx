import React, { useState } from 'react';
import ExportProgressModal from '../components/ExportProgressModal';
import { useLanguage } from '../contexts/LanguageContext';

type UserRole = 'public' | 'awardee' | 'cpb' | 'alumni' | 'admin' | 'partner' | null;

export default function DashboardScreen({ onNavigate, userRole }: { onNavigate: (page: string) => void, userRole: UserRole }) {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const { t, language } = useLanguage();
  const isEn = language === 'EN';

  const isAwardee = userRole === 'awardee';
  const isAlumni = userRole === 'alumni';

  return (
    <div className="w-full relative animate-in fade-in duration-300">
      {/* Hero Section - Personalized */}
      <section className="relative h-[200px] md:h-[260px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/80 dark:bg-[#0F172A]/90 z-10 transition-colors"></div>
          <img alt="Dashboard Hero" className="w-full h-full object-cover dark:opacity-40" src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000" />
        </div>
        <div className="relative z-20 px-4 md:px-10 w-full max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-on-primary dark:text-white mb-2 tracking-tight">
                {isAwardee 
                  ? (isEn ? 'Good Morning, Awardee' : 'Selamat Pagi, Awardee') 
                  : isAlumni 
                    ? (isEn ? 'Welcome Back, Alumni' : 'Selamat Datang Kembali, Alumni') 
                    : (isEn ? 'Contribution Dashboard' : 'Dashboard Kontribusi')}
              </h1>
              <p className="text-sm md:text-lg text-on-primary-container/90 dark:text-gray-300 max-w-2xl leading-relaxed">
                {isAwardee 
                  ? (isEn ? 'Your study is an investment for Indonesia. Keep us updated on your academic milestones and progress.' : 'Studi Anda adalah investasi bagi Indonesia. Pantau pencapaian akademik dan perkembangan Anda.')
                  : isAlumni 
                    ? (isEn ? 'Your continuous contribution builds Indonesia. Report your professional progress and social impact projects here.' : 'Kontribusi berkelanjutan Anda membangun Indonesia. Laporkan kemajuan profesional dan proyek dampak sosial Anda di sini.')
                    : (isEn ? 'Tracking the lifecycle of public funding as it transforms into sustainable community development.' : 'Melacak siklus dana publik saat bertransformasi menjadi pembangunan masyarakat yang berkelanjutan.')}
              </p>
            </div>
            {(isAwardee || isAlumni) && (
              <div className="flex items-center gap-3">
                 <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase font-bold text-on-primary/60 dark:text-gray-500 tracking-widest">{isEn ? 'Compliance Status' : 'Status Kepatuhan'}</span>
                    <span className="flex items-center gap-1.5 text-sm font-bold text-green-400">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> {isEn ? 'COMPLIANT' : 'PATUH'}
                    </span>
                 </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="px-4 md:px-10 py-10 max-w-6xl mx-auto space-y-12">
        
        {/* Core Reporting Workspace - The "Pure Space" */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-on-surface dark:text-white">{isEn ? 'Reporting Workspace' : 'Ruang Pelaporan'}</h2>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 mt-1">{isEn ? 'Submit and track your required progress reports.' : 'Kirim dan pantau laporan kemajuan yang diwajibkan.'}</p>
            </div>
            {isAwardee && (
              <button 
                onClick={() => onNavigate('submit-service-update')} 
                className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl font-bold hover:opacity-90 transition shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined">add_task</span>
                {isEn ? 'Submit Study Report' : 'Kirim Laporan Studi'}
              </button>
            )}
            {isAlumni && (
              <button 
                onClick={() => onNavigate('submit-service-update')} 
                className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl font-bold hover:opacity-90 transition shadow-lg shadow-primary/20"
              >
                <span className="material-symbols-outlined">work_history</span>
                {isEn ? 'Report Contribution' : 'Lapor Kontribusi'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Status Cards */}
            <div className="bg-surface-container-lowest dark:bg-gray-800 p-6 rounded-3xl border border-outline-variant dark:border-gray-700 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center">
                  <span className="material-symbols-outlined">{isAwardee ? 'school' : 'person_celebrate'}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">{isAwardee ? (isEn ? 'Current Semester' : 'Semester Saat Ini') : (isEn ? 'Contribution Year' : 'Tahun Kontribusi')}</h3>
                  <p className="text-xl font-bold text-on-surface dark:text-white">{isAwardee ? (isEn ? 'Semester 4' : 'Semester 4') : (isEn ? 'Year 3 of 6' : 'Tahun ke 3 dari 6')}</p>
                </div>
              </div>
              <div className="w-full bg-surface-container dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                <div className="bg-primary dark:bg-blue-500 h-full rounded-full transition-all duration-700" style={{ width: isAwardee ? '66%' : '50%' }}></div>
              </div>
              <p className="text-[10px] text-on-surface-variant dark:text-gray-500 mt-2 text-right font-medium">{isEn ? 'Estimated completion:' : 'Estimasi selesai:'} {isAwardee ? (isEn ? 'July 2025' : 'Juli 2025') : (isEn ? 'October 2028' : 'Oktober 2028')}</p>
            </div>

            <div className="bg-surface-container-lowest dark:bg-gray-800 p-6 rounded-3xl border border-outline-variant dark:border-gray-700 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-green-500/10 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center">
                  <span className="material-symbols-outlined">history_edu</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">{isAwardee ? (isEn ? 'Last Report' : 'Laporan Terakhir') : (isEn ? 'Alumni ID' : 'ID Alumni')}</h3>
                  <p className="text-xl font-bold text-on-surface dark:text-white">{isAwardee ? (isEn ? 'April 20, 2026' : '20 April 2026') : 'ALUM-2022-8491'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-green-600 font-bold">
                <span className="material-symbols-outlined text-[16px]">verified</span> {isEn ? 'Verified by Admin' : 'Terverifikasi Admin'}
              </div>
            </div>

            <div className="bg-surface-container-lowest dark:bg-gray-800 p-6 rounded-3xl border border-outline-variant dark:border-gray-700 shadow-sm md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 flex items-center justify-center">
                  <span className="material-symbols-outlined">priority_high</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">{isEn ? 'Upcoming Deadline' : 'Tenggat Mendatang'}</h3>
                  <p className="text-xl font-bold text-on-surface dark:text-white">{isEn ? 'June 15, 2026' : '15 Juni 2026'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold">
                 <span className="material-symbols-outlined text-[16px]">alarm</span> {isEn ? 'Next Periodic Report' : 'Laporan Berkala Berikutnya'}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Reporting Activity */}
        <section className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden">
           <div className="px-6 py-5 border-b border-outline-variant dark:border-gray-800 flex items-center justify-between">
              <h3 className="font-bold text-on-surface dark:text-white">{t('common.recentReports')}</h3>
              <button className="text-xs font-bold text-primary dark:text-blue-400 hover:underline">{t('common.viewHistory')}</button>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-center">
               <thead>
                 <tr className="bg-surface-container-low dark:bg-gray-800/30">
                   <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-widest">{isEn ? 'Type' : 'Tipe'}</th>
                   <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-widest">{isEn ? 'Submitted' : 'Dikirim'}</th>
                   <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-widest">{isEn ? 'Status' : 'Status'}</th>
                   <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant dark:text-gray-500 uppercase tracking-widest">{isEn ? 'Action' : 'Aksi'}</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-outline-variant dark:divide-gray-800">
                 {[
                   { type: isAwardee ? (isEn ? 'Smt 4 Progress' : 'Kema. Smt 4') : (isEn ? 'Year 3 Contribution' : 'Kontri. Tahun 3'), date: (isEn ? 'April 20, 2026' : '20 April 2026'), status: t('common.approved') },
                   { type: isAwardee ? (isEn ? 'Smt 3 Progress' : 'Kema. Smt 3') : (isEn ? 'Year 2 Contribution' : 'Kontri. Tahun 2'), date: (isEn ? 'October 15, 2025' : '15 Okt 2025'), status: t('common.approved') },
                   { type: isAwardee ? (isEn ? 'Field Study Report' : 'Lap. Studi Lapangan') : (isEn ? 'Career Update' : 'Pembaruan Karier'), date: (isEn ? 'July 04, 2025' : '04 Juli 2025'), status: t('common.approved') },
                 ].map((row, i) => (
                   <tr key={i} className="hover:bg-surface-container-low dark:hover:bg-gray-800/50 transition">
                     <td className="px-6 py-4">
                        <p className="text-sm font-bold text-on-surface dark:text-white">{row.type}</p>
                        <p className="text-xs text-on-surface-variant dark:text-gray-500">{isEn ? 'Document' : 'Dokumen'} {i + 1420}</p>
                     </td>
                     <td className="px-6 py-4 text-sm text-on-surface-variant dark:text-gray-400 font-data-tabular">{row.date}</td>
                     <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-bold uppercase">
                          <span className="w-1 h-1 rounded-full bg-green-500"></span> {row.status}
                        </span>
                     </td>
                     <td className="px-6 py-4">
                        <button className="text-primary dark:text-blue-400 hover:bg-primary/5 p-1.5 rounded-full transition">
                          <span className="material-symbols-outlined text-[20px]">visibility</span>
                        </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </section>

        {/* Resources & Support */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-surface-container-highest dark:bg-[#151E2D] p-8 rounded-3xl border border-outline-variant dark:border-gray-700 relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/5 dark:bg-blue-500/10 rounded-full group-hover:scale-110 transition-transform"></div>
              <h3 className="text-xl font-bold text-on-surface dark:text-white mb-2">{t('common.assistance')}</h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 leading-relaxed">
                {isEn ? 'If you have trouble submitting your report or have specific inquiries about your study milestones, please visit the LPDP Help Center.' : 'Jika Anda kesulitan mengirim laporan atau memiliki pertanyaan spesifik tentang pencapaian studi, silakan kunjungi Pusat Bantuan LPDP.'}
              </p>
              <button 
                onClick={() => onNavigate('help-center')}
                className="px-6 py-2.5 bg-surface dark:bg-gray-800 text-on-surface dark:text-white border border-outline-variant dark:border-gray-700 rounded-xl font-bold text-sm hover:bg-outline-variant dark:hover:bg-gray-700 transition"
              >
                {t('common.helpCenter')}
              </button>
           </div>
           <div className="bg-surface-container-highest dark:bg-[#151E2D] p-8 rounded-3xl border border-outline-variant dark:border-gray-700 relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-green-500/5 dark:bg-green-500/10 rounded-full group-hover:scale-110 transition-transform"></div>
              <h3 className="text-xl font-bold text-on-surface dark:text-white mb-2">{isEn ? 'Explore Public Value' : 'Eksplorasi Nilai Publik'}</h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 leading-relaxed">
                {isEn ? 'See how your peers are contributing and explore the broader impact of LPDP contributions nationwide.' : 'Lihat bagaimana rekan-rekan Anda berkontribusi dan jelajahi dampak lebih luas dari kontribusi LPDP secara nasional.'}
              </p>
              <button 
                onClick={() => onNavigate('public-transparency-hub')}
                className="px-6 py-2.5 bg-surface dark:bg-gray-800 text-on-surface dark:text-white border border-outline-variant dark:border-gray-700 rounded-xl font-bold text-sm hover:bg-outline-variant dark:hover:bg-gray-700 transition"
              >
                {isEn ? 'View Public Transparency Hub' : 'Lihat Pusat Transparansi Publik'}
              </button>
           </div>
        </section>

      </main>

      <footer className="w-full py-12 border-t border-outline-variant dark:border-gray-800 text-center bg-surface-container-highest dark:bg-gray-900 mt-20">
        <p className="text-xs text-on-surface-variant dark:text-gray-500 italic max-w-3xl mx-auto px-4">
            {isEn 
              ? 'Confidentiality Notice: This dashboard contains private information related to your LPDP funding and service records. Do not share your credentials or the information displayed here with unauthorized parties.' 
              : 'Pemberitahuan Kerahasiaan: Dashboard ini berisi informasi pribadi terkait pendanaan LPDP dan catatan layanan Anda. Jangan bagikan kredensial atau informasi yang ditampilkan di sini kepada pihak yang tidak berwenang.'}
        </p>
      </footer>

      {isExportModalOpen && <ExportProgressModal onClose={() => setIsExportModalOpen(false)} />}
    </div>
  );
}
