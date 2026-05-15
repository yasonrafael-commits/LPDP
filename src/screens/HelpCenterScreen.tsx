import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function HelpCenterScreen() {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const isEn = language === 'EN';

  const categories = [
    {
      title: isEn ? 'Contribution Period' : 'Masa Kontribusi',
      icon: 'update',
      articles: [
        isEn ? 'What is the LPDP contribution period?' : 'Apa itu masa kontribusi LPDP?',
        isEn ? 'How is the 2N contribution period calculated?' : 'Bagaimana masa kontribusi 2N dihitung?',
        isEn ? 'Why does contribution duration depend on official policy?' : 'Mengapa durasi kontribusi bergantung pada kebijakan resmi?',
        isEn ? 'What does “Completed Contribution” mean?' : 'Apa arti “Kontribusi Selesai”?',
        isEn ? 'What does “Under Review” mean?' : 'Apa arti “Dalam Peninjauan”?',
      ]
    },
    {
      title: isEn ? 'CPB / Transition' : 'CPB / Masa Transisi',
      icon: 'transfer_within_a_station',
      articles: [
        isEn ? 'What is CPB / Post-Study Transition?' : 'Apa itu CPB / Masa Transisi Pasca-Studi?',
        isEn ? 'What should recently graduated awardees report?' : 'Apa yang harus dilaporkan awardee yang baru lulus?',
        isEn ? 'How does transition status prevent misclassification?' : 'Bagaimana status transisi mencegah salah klasifikasi?',
        isEn ? 'When does contribution period start?' : 'Kapan masa kontribusi dimulai?',
      ]
    },
    {
      title: isEn ? 'Official Overseas Permission' : 'Izin Resmi Luar Negeri',
      icon: 'flight_takeoff',
      articles: [
        isEn ? 'What is official overseas permission?' : 'Apa itu izin resmi luar negeri?',
        isEn ? 'What is Letter of Consent / LoC?' : 'Apa itu Surat Persetujuan / LoC?',
        isEn ? 'How can alumni request permission for further study?' : 'Bagaimana alumni dapat meminta izin untuk studi lanjut?',
        isEn ? 'What overseas activities may be approved?' : 'Aktivitas luar negeri apa saja yang mungkin disetujui?',
        isEn ? 'How is overseas contribution status verified?' : 'Bagaimana status kontribusi di luar negeri diverifikasi?',
      ]
    },
    {
      title: isEn ? 'Public Access and Privacy' : 'Akses Publik dan Privasi',
      icon: 'shield_lock',
      articles: [
        isEn ? 'What can public users see?' : 'Apa yang bisa dilihat oleh pengguna publik?',
        isEn ? 'Why are some data hidden?' : 'Mengapa beberapa data disembunyikan?',
        isEn ? 'What is aggregated data?' : 'Apa itu data agregat?',
        isEn ? 'What is consent-based public profile?' : 'Apa itu profil publik berbasis persetujuan?',
        isEn ? 'How does LPDP Transparency Center protect privacy?' : 'Bagaimana Pusat Transparansi LPDP melindungi privasi?',
      ]
    },
    {
      title: isEn ? 'Research and Innovation' : 'Riset dan Inovasi',
      icon: 'science',
      articles: [
        isEn ? 'How can alumni connect ORCID or Scopus?' : 'Bagaimana alumni dapat menghubungkan ORCID atau Scopus?',
        isEn ? 'What research data can be displayed publicly?' : 'Data riset apa saja yang dapat ditampilkan ke publik?',
        isEn ? 'How can users download thesis or capstone abstracts?' : 'Bagaimana pengguna dapat mengunduh abstrak tesis atau capstone?',
        isEn ? 'How can external partners request collaboration?' : 'Bagaimana mitra eksternal dapat meminta kolaborasi?',
      ]
    },
    {
      title: isEn ? 'Reports and Exports' : 'Laporan dan Ekspor',
      icon: 'download',
      articles: [
        isEn ? 'How to download public PDF reports' : 'Cara mengunduh laporan PDF publik',
        isEn ? 'What is included in a public report?' : 'Apa yang termasuk dalam laporan publik?',
        isEn ? 'Why are some records excluded from public export?' : 'Mengapa beberapa catatan dikecualikan dari ekspor publik?',
        isEn ? 'How to interpret dashboard charts' : 'Cara membaca grafik dashboard',
      ]
    },
    {
      title: isEn ? 'Account and Security' : 'Akun dan Keamanan',
      icon: 'admin_panel_settings',
      articles: [
        isEn ? 'How to log in with LPDP SSO' : 'Cara masuk dengan SSO LPDP',
        isEn ? 'How multi-factor authentication works' : 'Bagaimana autentikasi multi-faktor bekerja',
        isEn ? 'How to change language preference' : 'Cara mengubah preferensi bahasa',
        isEn ? 'How to manage profile visibility' : 'Cara mengelola visibilitas profil',
        isEn ? 'How to report incorrect data' : 'Cara melaporkan data yang tidak valid',
      ]
    }
  ];

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1000px] mx-auto space-y-8">
        
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">
            {isEn ? 'Help Center' : 'Pusat Bantuan'}
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400 max-w-2xl mx-auto">
            {isEn ? 'Find clear answers about LPDP contribution period, public transparency data, privacy, official permission, research reporting, and dashboard features.' : 'Temukan jawaban yang jelas tentang masa kontribusi LPDP, data transparansi publik, privasi, izin resmi, pelaporan riset, dan fitur dashboard.'}
          </p>
          <div className="mt-8 max-w-xl mx-auto relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-gray-500 group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder={isEn ? "Search help articles, FAQ, policies, contribution rules, LoC, reports, or privacy..." : "Cari artikel bantuan, FAQ, kebijakan, aturan kontribusi, LoC, laporan, atau privasi..."}
              className="w-full bg-surface dark:bg-gray-800 border-2 border-outline-variant/50 dark:border-gray-700 rounded-full py-4 pl-12 pr-6 text-sm text-on-surface dark:text-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        <section className="mb-12">
          <h2 className="text-xl font-bold text-on-surface dark:text-white mb-6">
            {isEn ? 'Frequently Asked Questions' : 'Pertanyaan yang Sering Diajukan'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface border border-outline-variant dark:bg-gray-800/50 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg text-primary dark:text-[#60A5FA] mb-2">
                {isEn ? 'How is the contribution period calculated?' : 'Bagaimana masa kontribusi dihitung?'}
              </h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed mb-4">
                {isEn ? 'The default contribution period is calculated as two times the study duration. However, the applicable rule may depend on official LPDP policy, program, batch, or special category.' : 'Masa kontribusi default dihitung sebagai dua kali durasi studi. Namun, aturan yang belaku dapat bervariasi bergantung pada kebijakan resmi LPDP, program, batch, atau kategori khusus.'}
              </p>
              <div className="flex gap-3">
                 <button className="text-sm font-bold text-primary dark:text-[#60A5FA] hover:underline">
                   {isEn ? 'Read Full Explanation' : 'Baca Penjelasan Lengkap'}
                 </button>
              </div>
            </div>

             <div className="bg-surface border border-outline-variant dark:bg-gray-800/50 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg text-primary dark:text-[#60A5FA] mb-2">
                {isEn ? 'What is Letter of Consent / LoC?' : 'Apa itu Surat Persetujuan / LoC?'}
              </h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed mb-4">
                {isEn ? 'A Letter of Consent is an official permission document that may be required when alumni request approval for certain overseas activities during their contribution period.' : 'Surat Persetujuan adalah dokumen izin resmi yang mungkin diperlukan saat alumni meminta persetujuan untuk aktivitas luar negeri tertentu selama masa kontribusi mereka.'}
              </p>
              <div className="flex gap-3">
                 <button className="text-sm font-bold text-primary dark:text-[#60A5FA] hover:underline">
                   {isEn ? 'Read Official Permission Guide' : 'Baca Panduan Izin Resmi'}
                 </button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-on-surface dark:text-white mb-6">
            {isEn ? 'Browse by Category' : 'Telusuri Berdasarkan Kategori'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, idx) => (
              <div key={idx} className="bg-surface-container-low dark:bg-gray-800/30 border border-outline-variant dark:border-gray-700 rounded-2xl p-6">
                 <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                     <span className="material-symbols-outlined">{category.icon}</span>
                   </div>
                   <h3 className="font-bold text-on-surface dark:text-white">{category.title}</h3>
                 </div>
                 <ul className="space-y-3">
                   {category.articles.map((article, j) => (
                     <li key={j}>
                       <button className="text-sm text-on-surface-variant dark:text-gray-400 text-center hover:text-primary dark:hover:text-[#60A5FA] transition group flex items-start gap-2">
                         <span className="material-symbols-outlined text-[16px] mt-0.5 opacity-0 group-hover:opacity-100 -ml-6 transition-all absolute">arrow_right</span>
                         <span className="group-hover:translate-x-2 transition-transform block">{article}</span>
                       </button>
                     </li>
                   ))}
                 </ul>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
