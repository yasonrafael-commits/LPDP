import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import HelpCenterScreen from './HelpCenterScreen';
import DataMethodologyScreen from './DataMethodologyScreen';

export default function ReportsHelpHub() {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [activeTab, setActiveTab] = useState<'reports' | 'help' | 'methodology' | 'faq'>('reports');

  const tabs = [
    { id: 'reports', label: isEn ? 'Public Reports' : 'Laporan Publik' },
    { id: 'help', label: isEn ? 'Help Center' : 'Pusat Bantuan' },
    { id: 'methodology', label: isEn ? 'Data Methodology' : 'Metodologi Data' },
    { id: 'faq', label: isEn ? 'FAQ' : 'FAQ' },
  ] as const;

  return (
    <div className="w-full min-h-[calc(100vh-64px)] bg-background dark:bg-[#0F172A] pt-4 md:pt-8 pb-12 px-4 md:px-8">
      <div className="max-w-[1440px] mx-auto space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-on-surface dark:text-white">
            {isEn ? 'Reports & Help' : 'Laporan & Bantuan'}
          </h1>
          <p className="text-on-surface-variant dark:text-gray-400 mt-2">
            {isEn ? 'Access official transparency reports, methodology documentation, and support resources.' : 'Akses laporan transparansi resmi, dokumentasi metodologi, dan sumber bantuan.'}
          </p>
        </header>

        <div className="flex border-b border-outline-variant dark:border-gray-800 overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`whitespace-nowrap px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-primary text-primary dark:text-[#60A5FA] font-bold'
                  : 'border-transparent text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pt-4">
          {activeTab === 'reports' && (
             <div className="animate-in fade-in duration-300 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[
                   { t: 'Public Value Report 2023', d: isEn ? 'A comprehensive PDF document outlining aggregated statistics, compliance rates, and impact highlights.' : 'Dokumen PDF komprehensif yang menguraikan statistik agregat, tingkat kepatuhan, dan sorotan dampak.' },
                   { t: 'Regional Impact Report', d: isEn ? 'A comprehensive PDF document outlining aggregated statistics, compliance rates, and impact highlights.' : 'Dokumen PDF komprehensif yang menguraikan statistik agregat, tingkat kepatuhan, dan sorotan dampak.' },
                   { t: 'Contribution Period Summary Q1', d: isEn ? 'A comprehensive PDF document outlining aggregated statistics, compliance rates, and impact highlights.' : 'Dokumen PDF komprehensif yang menguraikan statistik agregat, tingkat kepatuhan, dan sorotan dampak.' },
                   { t: 'Research Impact Report 2023', d: isEn ? 'A comprehensive PDF document outlining aggregated statistics, compliance rates, and impact highlights.' : 'Dokumen PDF komprehensif yang menguraikan statistik agregat, tingkat kepatuhan, dan sorotan dampak.' },
                   { t: 'Public Trust & Accountability Report', d: isEn ? 'A comprehensive PDF document outlining aggregated statistics, compliance rates, and impact highlights.' : 'Dokumen PDF komprehensif yang menguraikan statistik agregat, tingkat kepatuhan, dan sorotan dampak.' },
                   { t: 'Annual Summary', d: isEn ? 'A comprehensive PDF document outlining aggregated statistics, compliance rates, and impact highlights.' : 'Dokumen PDF komprehensif yang menguraikan statistik agregat, tingkat kepatuhan, dan sorotan dampak.' },
                   { t: isEn ? 'Live Contribution Feed' : 'Umpan Kontribusi Langsung', d: isEn ? 'Real-time transparency portal showing verified academic milestones and alumni contributions.' : 'Portal transparansi real-time yang menunjukkan pencapaian akademik dan kontribusi alumni yang terverifikasi.' }
                 ].map((report, i) => (
                    <div key={i} className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-2xl p-6 shadow-sm flex flex-col group hover:border-primary/50 transition">
                       <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined">description</span>
                       </div>
                       <h3 className="text-lg font-bold text-on-surface dark:text-white mb-2">{report.t}</h3>
                       <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 flex-1">
                          {report.d}
                       </p>
                       <div className="flex items-center gap-3 pt-4 border-t border-outline-variant dark:border-gray-700 mt-auto">
                          <button className="flex-1 bg-surface-container dark:bg-gray-800 text-on-surface dark:text-white font-bold py-2 rounded-lg text-sm hover:bg-surface-variant dark:hover:bg-gray-700 transition flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-[16px]">visibility</span> {isEn ? 'Preview' : 'Pratinjau'}
                          </button>
                          <button className="flex-1 bg-primary text-white font-bold py-2 rounded-lg text-sm hover:opacity-90 transition flex items-center justify-center gap-2 shadow-sm">
                            <span className="material-symbols-outlined text-[16px]">download</span> PDF
                          </button>
                       </div>
                    </div>
                 ))}
             </div>
          )}

          {activeTab === 'help' && (
             <div className="animate-in fade-in duration-300">
                <HelpCenterScreen />
             </div>
          )}

          {activeTab === 'methodology' && (
             <div className="animate-in fade-in duration-300">
                <DataMethodologyScreen />
             </div>
          )}

          {activeTab === 'faq' && (
             <div className="animate-in fade-in duration-300 max-w-3xl space-y-4">
                 {[
                   { 
                     q: isEn ? 'How is the contribution period calculated?' : 'Bagaimana masa kontribusi dihitung?', 
                     a: isEn ? 'By default, the required service contribution is calculated as 2N (twice the study period). However, your exact obligation may follow a legacy rule depending on your official contract year.' : 'Secara default, kontribusi layanan yang diwajibkan dihitung sebagai 2N (dua kali masa studi). Namun, kewajiban tepat Anda mungkin mengikuti aturan lama tergantung pada tahun kontrak resmi Anda.' 
                   },
                   { 
                     q: isEn ? 'What is CPB / Transition?' : 'Apa itu CPB / Transisi?', 
                     a: isEn ? 'CPB (Calon Penerima Beasiswa) or Transition refers to the grace period after graduation when an awardee is preparing to return to Indonesia, seeking employment, or setting up their contribution plan.' : 'CPB (Calon Penerima Beasiswa) atau Transisi mengacu pada masa tenggang setelah lulus ketika awardee bersiap untuk kembali ke Indonesia, mencari pekerjaan, atau mengatur rencana kontribusi mereka.' 
                   },
                   { 
                     q: isEn ? 'What is Letter of Consent / LoC?' : 'Apa itu Letter of Consent / LoC?', 
                     a: isEn ? 'A Letter of Consent is a documented agreement or official permission allowing an awardee or alumni to work or reside overseas for specific valid reasons without violating their core service obligation.' : 'Letter of Consent adalah perjanjian terdokumentasi atau izin resmi yang memungkinkan awardee atau alumni untuk bekerja atau tinggal di luar negeri karena alasan valid tertentu tanpa melanggar kewajiban pengabdian utama mereka.' 
                   },
                   { 
                     q: isEn ? 'Why are some profiles hidden?' : 'Mengapa beberapa profil disembunyikan?', 
                     a: isEn ? 'The LPDP Transparency Center operates on a Consent-Based privacy model. Detailed profiles are only visible publicly if the specific alumni has explicitly opted-in to share their data.' : 'LPDP Transparency Center beroperasi dengan model privasi berbasis persetujuan. Profil terperinci hanya terlihat secara publik jika alumni tersebut telah secara eksplisit memilih untuk membagikan data mereka.' 
                   },
                   { 
                     q: isEn ? 'What can public users see?' : 'Apa yang bisa dilihat oleh pengguna publik?', 
                     a: isEn ? 'Public users can freely access aggregated national and regional statistics, completely anonymized compliance tracking, and public records for those who opted-in. No private contact info is ever exposed.' : 'Pengguna publik dapat secara bebas mengakses statistik nasional dan regional yang diagregasi, pelacakan kepatuhan yang sepenuhnya anonim, dan catatan publik bagi mereka yang memilih untuk berpartitipasi. Tidak ada informasi kontak pribadi yang pernah diekspos.' 
                   }
                 ].map((faq, i) => (
                    <div key={i} className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl p-5 break-inside-avoid">
                       <h3 className="font-bold text-on-surface dark:text-white flex items-start gap-3">
                         <span className="text-primary dark:text-blue-400 mt-0.5">Q:</span> {faq.q}
                       </h3>
                       <p className="text-sm text-on-surface-variant dark:text-gray-400 mt-2 flex items-start gap-3">
                         <span className="text-on-surface-variant dark:text-gray-500 font-bold mt-0.5">A:</span> {faq.a}
                       </p>
                    </div>
                 ))}
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
