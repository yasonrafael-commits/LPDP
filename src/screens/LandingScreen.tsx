import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function LandingScreen({ onNavigate, darkMode, setDarkMode, userRole, isSection }: { onNavigate: (s: string, role?: string) => void, darkMode: boolean, setDarkMode: (d: boolean) => void, userRole?: string | null, isSection?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { t, language } = useLanguage();
  const isEn = language === 'EN';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={isSection ? "" : "w-full min-h-screen bg-surface dark:bg-[#0F172A] flex flex-col"}>
      {/* Header */}
      {!isSection && (
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md shadow-sm border-b border-outline-variant dark:border-gray-800' : 'bg-transparent'}`}>
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20">LP</div>
            <span className={`font-bold text-lg ${scrolled ? 'text-on-surface dark:text-white' : 'text-on-surface dark:text-white'}`}>
              {isEn ? 'LPDP Transparency Center' : 'Pusat Transparansi LPDP'}
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6">
             <button onClick={() => onNavigate('landing')} className={`text-sm font-medium transition ${scrolled ? 'text-primary dark:text-blue-400 font-bold border-b-2 border-primary' : 'text-primary dark:text-blue-400 font-bold'}`}>{t('nav.home')}</button>
            <button onClick={() => onNavigate('public-transparency-hub')} className={`text-sm font-medium transition ${scrolled ? 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white' : 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white'}`}>{t('nav.publicTransparency')}</button>
            <button onClick={() => onNavigate('contribution-impact-hub')} className={`text-sm font-medium transition ${scrolled ? 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white' : 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white'}`}>{t('nav.contributionImpact')}</button>
            <button onClick={() => onNavigate('research-collab-hub')} className={`text-sm font-medium transition ${scrolled ? 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white' : 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white'}`}>{t('nav.researchCollab')}</button>
            <button onClick={() => onNavigate('reports-help-hub')} className={`text-sm font-medium transition ${scrolled ? 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white' : 'text-on-surface-variant hover:text-primary dark:text-gray-300 dark:hover:text-white'}`}>{t('nav.reportsHelp')}</button>
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button onClick={() => setDarkMode(!darkMode)} className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-variant dark:text-gray-400 dark:hover:bg-gray-800 rounded-full transition">
              <span className="material-symbols-outlined text-[20px]">{darkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </div>
      </header>
      )}

      <main className={isSection ? "w-full pt-16 md:pt-24" : "flex-1 w-full pt-20"}>
        
        {/* Hero Section */}
        <section className="relative px-4 md:px-8 pt-16 pb-24 overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 max-w-[1440px] mx-auto z-0 pointer-events-none">
             <div className="absolute top-20 -left-64 w-[600px] h-[600px] bg-primary/5 dark:bg-blue-500/5 rounded-full blur-[100px]"></div>
             <div className="absolute top-40 -right-64 w-[600px] h-[600px] bg-[#D4AF37]/5 dark:bg-[#D4AF37]/10 rounded-full blur-[100px]"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary dark:text-white tracking-tight leading-[1.1] mb-6">
              {isEn ? 'Transparency, Contribution, and Public Trust' : 'Transparansi, Kontribusi, dan Kepercayaan Publik'} <span className="opacity-80 block mt-2 text-3xl md:text-5xl">{isEn ? 'in One Platform' : 'dalam Satu Platform'}</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
              {isEn ? 'Explore LPDP contribution, alumni progress, service obligation data, research impact, and public value through a secure and responsible transparency system.' : 'Eksplorasi kontribusi LPDP, kemajuan alumni, data kewajiban mengabdi, dampak riset, dan nilai publik melalui sistem transparansi yang aman dan bertanggung jawab.'}
            </p>
            
            <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
              <button 
                onClick={() => onNavigate('alumni-progress')}
                className="px-8 py-4 bg-[#E55A10] text-white font-bold rounded-2xl hover:opacity-90 transition shadow-xl shadow-[#E55A10]/20 flex items-center gap-2"
              >
                <span className="material-symbols-outlined">analytics</span>
                {isEn ? 'View Progress & Live Feed' : 'Lihat Kemajuan & Umpan Langsung'}
              </button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 pt-4">
              <span className="flex items-center gap-2 text-xs md:text-sm font-medium text-on-surface-variant dark:text-gray-400 bg-surface-container dark:bg-gray-800/50 px-3 py-1.5 rounded-full border border-outline-variant dark:border-gray-700">
                <span className="material-symbols-outlined text-[16px] text-green-600 dark:text-green-500">verified_user</span> {isEn ? 'Aggregated Public Data' : 'Data Publik Agregat'}
              </span>
              <span className="flex items-center gap-2 text-xs md:text-sm font-medium text-on-surface-variant dark:text-gray-400 bg-surface-container dark:bg-gray-800/50 px-3 py-1.5 rounded-full border border-outline-variant dark:border-gray-700">
                <span className="material-symbols-outlined text-[16px] text-primary dark:text-[#60A5FA]">lock</span> {isEn ? 'Secure Login' : 'Login Aman'}
              </span>
              <span className="flex items-center gap-2 text-xs md:text-sm font-medium text-on-surface-variant dark:text-gray-400 bg-surface-container dark:bg-gray-800/50 px-3 py-1.5 rounded-full border border-outline-variant dark:border-gray-700">
                <span className="material-symbols-outlined text-[16px] text-[#D4AF37]">admin_panel_settings</span> {isEn ? 'Consent-Based Profiles' : 'Profil Berbasis Persetujuan'}
              </span>
            </div>
          </div>
        </section>

        {/* 4 Cards Section */}
        <section className="px-4 md:px-8 py-16 bg-surface-container-low dark:bg-[#111827] border-y border-outline-variant dark:border-gray-800 relative">
          <div className="max-w-[1440px] mx-auto">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-4">{isEn ? 'Choose Your Access Path' : 'Pilih Jalur Akses Anda'}</h2>
              <p className="text-base md:text-lg text-on-surface-variant dark:text-gray-400 leading-relaxed">
                {isEn ? 'This platform separates private user data from public transparency information. Awardees, CPB users, and alumni access personalized dashboards through secure login, while public users can explore aggregated transparency data without creating an account.' : 'Platform ini memisahkan data pribadi pengguna dari informasi transparansi publik. Awardee, pengguna CPB, dan alumni mengakses dashboard pribadi dengan login aman, sementara publik dapat mengeksplorasi data transparansi agregat tanpa membuat akun.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              
              {/* Card 1: Awardee Ongoing */}
              <div className="bg-surface dark:bg-[#1a2333] border border-outline-variant dark:border-gray-700 rounded-3xl p-6 md:p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 dark:bg-blue-500/10 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[28px]">school</span>
                    </div>
                    <span className="px-3 py-1 bg-surface-variant dark:bg-gray-800 text-on-surface-variant dark:text-gray-300 text-xs font-bold rounded flex items-center gap-1.5 border border-outline-variant dark:border-gray-700">
                      <span className="material-symbols-outlined text-[14px]">lock</span> {t('role.loginRequired')}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-on-surface dark:text-white mb-1">{t('role.awardee')}</h3>
                  <p className="text-primary dark:text-[#60A5FA] font-medium text-sm mb-4">{t('role.awardeeDesc')}</p>
                  
                <p className="text-on-surface-variant dark:text-gray-400 text-sm leading-relaxed mb-6">
                  {isEn ? 'Monitor study progress, funding updates, academic milestones, research outputs, and periodic reporting in a secure personal dashboard.' : 'Pantau progres studi, pembaruan pendanaan, pencapaian akademik, output riset, dan pelaporan berkala dalam dashboard pribadi yang aman.'}
                </p>
                  
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {['Study progress tracker', 'Funding and disbursement status', 'Academic milestone report', 'Contribution plan'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                        <span className="material-symbols-outlined text-[18px] text-green-600 dark:text-green-500">check_circle</span> {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-2 mb-4">
                    <button onClick={() => onNavigate('login-awardee')} className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition flex items-center justify-center gap-2">
                       <span className="material-symbols-outlined text-[18px]">lock</span> {t('role.awardeeAction')}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-outline-variant dark:border-gray-700">
                    <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">
                      Use this portal if you are currently studying with LPDP funding. You can monitor your study progress, funding status, academic milestones, research outputs, contribution plan, and required periodic reports.
                    </p>
                    <p className="flex items-center gap-1.5 mt-3 text-xs font-medium text-on-surface-variant dark:text-gray-400">
                      <span className="material-symbols-outlined text-[14px]">info</span> Your academic and funding data is private and only visible after secure login.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Alumni */}
              <div className="bg-surface dark:bg-[#1a2333] border border-outline-variant dark:border-gray-700 rounded-3xl p-6 md:p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 dark:bg-green-900/10 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[28px]">social_leaderboard</span>
                    </div>
                    <span className="px-3 py-1 bg-surface-variant dark:bg-gray-800 text-on-surface-variant dark:text-gray-300 text-xs font-bold rounded flex items-center gap-1.5 border border-outline-variant dark:border-gray-700">
                      <span className="material-symbols-outlined text-[14px]">lock</span> {t('role.loginRequired')}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-on-surface dark:text-white mb-1">{t('role.alumni')}</h3>
                  <p className="text-green-600 dark:text-green-400 font-medium text-sm mb-4">{t('role.alumniDesc')}</p>
                  
                <p className="text-on-surface-variant dark:text-gray-400 text-sm leading-relaxed mb-6">
                  {isEn ? 'Update career progress, submit contribution reports, track contribution period obligation, manage consent settings, and sync research outputs.' : 'Perbarui kemajuan karier, serahkan laporan kontribusi, pantau kewajiban masa kontribusi, kelola privasi, dan sinkronkan luaran riset.'}
                </p>
                  
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {['Personal impact tracker', 'Contribution period progress', 'Privacy and consent controls', 'ORCID / Scopus research sync'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-on-surface dark:text-gray-300">
                        <span className="material-symbols-outlined text-[18px] text-green-600 dark:text-green-500">check_circle</span> {feat}
                      </li>
                    ))}
                  </ul>

                  <button onClick={() => onNavigate('login-alumni')} className="w-full py-3.5 bg-surface-variant text-on-surface dark:bg-gray-800 dark:text-white font-bold rounded-xl border border-outline-variant dark:border-gray-700 hover:bg-outline-variant/30 dark:hover:bg-gray-700 transition mb-4">
                    {t('role.alumniAction')}
                  </button>

                  <div className="pt-4 border-t border-outline-variant dark:border-gray-700">
                    <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">
                      Use this portal if you are an LPDP alumni. You can update your career progress, submit annual contribution reports, track your contribution period obligation, manage your public visibility, and optionally connect LinkedIn, ORCID, or Scopus.
                    </p>
                    <p className="flex items-start gap-1.5 mt-3 text-xs font-medium text-on-surface-variant dark:text-gray-400">
                      <span className="material-symbols-outlined text-[16px] shrink-0">info</span> <span>You control whether your profile appears publicly, stays private, or is included only in aggregated data.</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Public Data Strategy Section */}
        <section className="px-4 md:px-8 py-20 bg-surface dark:bg-[#0F172A] relative">
           <div className="max-w-[1440px] mx-auto space-y-12">
               <div className="max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-4">
                  {isEn ? 'What Public Users Can Explore' : 'Apa yang Dapat Dieksplorasi Publik'}
                </h2>
                <p className="text-lg text-on-surface-variant dark:text-gray-400 leading-relaxed">
                  {isEn 
                    ? 'Public Access is designed to provide meaningful transparency without exposing private personal data. Explore the impact of education investment safely.' 
                    : 'Akses Publik dirancang untuk memberikan transparansi yang bermakna tanpa mengekspos data pribadi. Eksplorasi dampak investasi pendidikan dengan aman.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {[
                  {
                    title: isEn ? "Interactive Regional Map" : "Peta Wilayah Interaktif",
                    desc: isEn ? "View alumni and contribution distribution by province or city level using aggregated data. Full personal names are hidden unless users have opted in." : "Lihat distribusi alumni dan kontribusi menurut tingkat provinsi atau kota menggunakan data agregat. Nama lengkap disembunyikan kecuali pengguna telah memberikan persetujuan.",
                    icon: "map"
                  },
                  {
                    title: isEn ? "Public Value Dashboard" : "Dashboard Nilai Publik",
                    desc: isEn ? "Explore how public education investment returns as research, public service, social projects, innovation, teaching, and community contribution." : "Eksplorasi bagaimana investasi pendidikan publik kembali sebagai riset, layanan publik, proyek sosial, inovasi, pengajaran, dan kontribusi masyarakat.",
                    icon: "query_stats"
                  },
                  {
                    title: isEn ? "National Contribution Period Tracker" : "Pelacak Masa Kontribusi Nasional",
                    desc: isEn ? "View national-level statistics such as active service, completed service, CPB transition, official overseas permission, and under-review cases." : "Lihat statistik tingkat nasional seperti layanan aktif, layanan selesai, transisi CPB, izin luar negeri resmi, dan kasus dalam peninjauan.",
                    icon: "donut_large"
                  },
                  {
                    title: isEn ? "Research and Innovation Impact" : "Dampak Riset dan Inovasi",
                    desc: isEn ? "Explore aggregated research outputs, publications, policy briefs, patents, innovations, ORCID or Scopus-based research summaries, and verified academic contributions." : "Eksplorasi output riset agregat, publikasi, ringkasan kebijakan, paten, inovasi, ringkasan riset berbasis ORCID atau Scopus, dan kontribusi akademik yang terverifikasi.",
                    icon: "science"
                  },
                  {
                    title: isEn ? "Transparency Reports" : "Laporan Transparansi",
                    desc: isEn ? "Download annual reports, regional impact reports, research impact reports, and public trust summaries in PDF format." : "Unduh laporan tahunan, laporan dampak wilayah, laporan dampak riset, dan ringkasan kepercayaan publik dalam format PDF.",
                    icon: "lab_profile"
                  },
                  {
                    title: isEn ? "Data Ethics and Privacy" : "Etika Data dan Privasi",
                    desc: isEn ? "Understand how the platform protects personal information, uses aggregated data, and displays individual profiles only with consent." : "Pahami bagaimana platform melindungi informasi pribadi, menggunakan data agregat, dan menampilkan profil individu hanya dengan persetujuan.",
                    icon: "policy"
                  }
                ].map((feature, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 shadow-sm flex flex-col gap-4">
                     <span className="material-symbols-outlined text-[32px] text-primary dark:text-[#60A5FA]">{feature.icon}</span>
                     <div>
                       <h4 className="font-bold text-on-surface dark:text-white mb-2">{feature.title}</h4>
                       <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                     </div>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* Identity Management Flow & Security */}
        <section className="px-4 md:px-8 py-20 bg-surface-container-low dark:bg-[#111827] border-t border-outline-variant dark:border-gray-800 relative">
           <div className="max-w-[1440px] mx-auto text-center">
             <div className="max-w-3xl mx-auto mb-16">
               <span className="material-symbols-outlined text-[40px] text-green-600 dark:text-green-500 mb-6">shield_lock</span>
               <h2 className="text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-4">
                 {isEn ? 'Secure Access and Privacy Protection' : 'Akses Aman dan Perlindungan Privasi'}
               </h2>
               <p className="text-lg text-on-surface-variant dark:text-gray-400 leading-relaxed">
                 {isEn 
                   ? 'Awardees, CPB users, and alumni access personal dashboards through secure authentication. Public users access only aggregated and privacy-safe information.' 
                   : 'Awardee, pengguna CPB, dan alumni mengakses dashboard pribadi melalui otentikasi aman. Pengguna publik hanya mengakses informasi agregat yang aman bagi privasi.'}
               </p>
             </div>

             <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 overflow-x-auto pb-8 hide-scrollbar max-w-5xl mx-auto">
               
               {/* Arrow connectors are tricky in purely responsive, so we'll use a neat flex sequence */}
               <div className="flex flex-col items-center min-w-[160px]">
                 <div className="w-16 h-16 rounded-full bg-surface dark:bg-gray-800 flex items-center justify-center border border-outline-variant dark:border-gray-700 shadow-sm text-primary dark:text-blue-400 font-bold mb-4 z-10"><span className="material-symbols-outlined">route</span></div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Step 1' : 'Langkah 1'}</p>
                 <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">{isEn ? 'Choose Access Path' : 'Pilih Jalur Akses'}</p>
               </div>

               <div className="hidden md:block w-12 h-px bg-outline-variant dark:bg-gray-700 -mt-12"></div>

               <div className="flex flex-col items-center min-w-[160px]">
                 <div className="w-16 h-16 rounded-full bg-surface dark:bg-gray-800 flex items-center justify-center border border-outline-variant dark:border-gray-700 shadow-sm text-primary dark:text-blue-400 font-bold mb-4 z-10"><span className="material-symbols-outlined">login</span></div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Step 2' : 'Langkah 2'}</p>
                 <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">{isEn ? 'Login or Public Access' : 'Masuk atau Akses Publik'}</p>
               </div>

               <div className="hidden md:block w-12 h-px bg-outline-variant dark:bg-gray-700 -mt-12"></div>

               <div className="flex flex-col items-center min-w-[160px]">
                 <div className="w-16 h-16 rounded-full bg-surface dark:bg-gray-800 flex items-center justify-center border border-outline-variant dark:border-gray-700 shadow-sm text-primary dark:text-blue-400 font-bold mb-4 z-10"><span className="material-symbols-outlined">rule</span></div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Step 3' : 'Langkah 3'}</p>
                 <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">{isEn ? 'Review Privacy/Consent' : 'Tinjau Privasi/Persetujuan'}</p>
               </div>

               <div className="hidden md:block w-12 h-px bg-outline-variant dark:bg-gray-700 -mt-12"></div>

               <div className="flex flex-col items-center min-w-[160px]">
                 <div className="w-16 h-16 rounded-full bg-surface dark:bg-gray-800 flex items-center justify-center border border-outline-variant dark:border-gray-700 shadow-sm text-primary dark:text-blue-400 font-bold mb-4 z-10"><span className="material-symbols-outlined">space_dashboard</span></div>
                 <p className="text-sm font-bold text-on-surface dark:text-white">{isEn ? 'Step 4' : 'Langkah 4'}</p>
                 <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-1">{isEn ? 'Access Dashboards' : 'Akses Dashboard'}</p>
               </div>

             </div>
           </div>
        </section>

      </main>

      {/* Footer */}
      {!isSection && (
      <footer className="bg-surface border-t border-outline-variant dark:bg-[#0F172A] dark:border-gray-800 py-12 px-4 md:px-8">
         <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded shadow-sm text-white flex items-center justify-center text-xs font-bold font-data-tabular">LP</div>
              <span className="font-bold text-sm text-on-surface dark:text-white">LPDP Transparency Center © 2025</span>
            </div>
            <div className="flex gap-6 text-sm text-on-surface-variant dark:text-gray-400">
               <button className="hover:text-primary dark:hover:text-white" onClick={() => onNavigate('data-ethics')}>Data Ethics & Privacy</button>
               <button className="hover:text-primary dark:hover:text-white">Terms of Use</button>
               <button className="hover:text-primary dark:hover:text-white">Help Center</button>
            </div>
         </div>
      </footer>
      )}
    </div>
  );
}
