import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'EN' | 'ID';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { EN: 'Home', ID: 'Beranda' },
  'nav.publicTransparency': { EN: 'Public Transparency', ID: 'Transparansi Publik' },
  'nav.contributionImpact': { EN: 'Contribution & Impact', ID: 'Kontribusi & Dampak' },
  'nav.researchCollab': { EN: 'Research & Collaboration', ID: 'Riset & Kolaborasi' },
  'nav.reportsHelp': { EN: 'Reports & Help', ID: 'Laporan & Bantuan' },
  'nav.contributionDashboard': { EN: 'Contribution Dashboard', ID: 'Dashboard Kontribusi' },
  'nav.contributionTracker': { EN: 'Contribution Tracker', ID: 'Pelacak Masa Kontribusi' },
  'nav.regionalImpactMap': { EN: 'Regional Impact Map', ID: 'Peta Dampak Wilayah' },
  'nav.researchImpact': { EN: 'Research Impact', ID: 'Dampak Riset' },
  'nav.publicReports': { EN: 'Public Reports', ID: 'Laporan Publik' },
  'nav.policyExplainer': { EN: 'Policy Explainer', ID: 'Penjelasan Kebijakan' },
  'nav.dataEthics': { EN: 'Data Ethics', ID: 'Etika Data' },
  'nav.helpCenter': { EN: 'Help Center & FAQ', ID: 'Pusat Bantuan & FAQ' },
  'nav.dataMethodology': { EN: 'Data Methodology', ID: 'Metodologi Data' },
  'nav.search': { EN: 'Search...', ID: 'Cari...' },
  'nav.logout': { EN: 'Log out', ID: 'Keluar' },
  'nav.settings': { EN: 'Settings', ID: 'Pengaturan' },
  'nav.exit': { EN: 'Exit Experience', ID: 'Keluar' },
  'nav.about': { EN: 'About', ID: 'Tentang' },
  'nav.login': { EN: 'Login', ID: 'Masuk' },
  'nav.overview': { EN: 'Overview', ID: 'Ikhtisar' },
  'nav.studyReport': { EN: 'Study Report', ID: 'Laporan Studi' },
  'nav.notifications': { EN: 'Notifications', ID: 'Notifikasi' },
  'nav.transitionStatus': { EN: 'Transition Status', ID: 'Status Transisi' },
  'nav.contributionReport': { EN: 'Contribution Report', ID: 'Laporan Kontribusi' },
  'nav.myImpactView': { EN: 'My Impact View', ID: 'Lihat Dampak Saya' },
  'nav.serviceProgress': { EN: 'Service Progress', ID: 'Kemajuan Layanan' },
  'nav.privacySettings': { EN: 'Privacy Settings', ID: 'Pengaturan Privasi' },
  'nav.postOpportunity': { EN: 'Post Opportunity', ID: 'Pasang Lowongan' },
  'nav.talentPool': { EN: 'Talent Pool', ID: 'Kumpulan Talenta' },
  'nav.applications': { EN: 'Applications', ID: 'Lamaran' },
  'nav.userVerification': { EN: 'User Verification', ID: 'Verifikasi Pengguna' },
  'nav.contributionRecords': { EN: 'Contribution Records', ID: 'Catatan Kontribusi' },
  'nav.auditLog': { EN: 'Audit Log', ID: 'Log Audit' },
  'nav.dataQuality': { EN: 'Data Quality', ID: 'Kualitas Data' },
  'nav.annualReport': { EN: 'Annual Report', ID: 'Laporan Tahunan' },

  'common.goodMorning': { EN: 'Good Morning', ID: 'Selamat Pagi' },
  'common.welcomeBack': { EN: 'Welcome Back', ID: 'Selamat Datang Kembali' },
  'common.assistance': { EN: 'Need Assistance?', ID: 'Butuh Bantuan?' },
  'common.helpCenter': { EN: 'Go to Help Center', ID: 'Ke Pusat Bantuan' },
  'common.recentReports': { EN: 'Recent Reports', ID: 'Laporan Terbaru' },
  'common.viewHistory': { EN: 'View History', ID: 'Lihat Riwayat' },
  'common.approved': { EN: 'Approved', ID: 'Disetujui' },
  'common.submitReport': { EN: 'Submit Report', ID: 'Kirim Laporan' },
  'public.contributionFeed': { EN: 'Public Contribution Feed', ID: 'Umpan Kontribusi Publik' },
  'public.academicProgress': { EN: 'Awardee Academic Progress', ID: 'Kemajuan Akademik Awardee' },
  'public.conferences': { EN: 'Conferences & Publications', ID: 'Konferensi & Publikasi' },
  'public.alumniProgressTitle': { EN: 'Alumni Contribution Progress', ID: 'Kemajuan Kontribusi Alumni' },
  'public.alumniProgressDesc': { EN: 'Explore how alumni are progressing through their contribution period in an ethical and transparent way.', ID: 'Eksplorasi bagaimana alumni menjalani masa kontribusi mereka secara etis dan transparan.' },
  'public.aggregatedView': { EN: 'Public / Aggregated View', ID: 'Tampilan Publik / Agregat' },
  'filter.graduationYear': { EN: 'Graduation Year', ID: 'Tahun Kelulusan' },
  'filter.sector': { EN: 'Sector', ID: 'Sektor' },
  'filter.location': { EN: 'Current Location', ID: 'Lokasi Saat Ini' },
  'status.active': { EN: 'Active Contribution', ID: 'Kontribusi Aktif' },
  'status.completed': { EN: 'Completed', ID: 'Selesai' },
  'status.transition': { EN: 'CPB Transition', ID: 'Transisi CPB' },
  'status.overseas': { EN: 'Official Overseas Permission', ID: 'Izin Luar Negeri Resmi' },
  'status.furtherStudy': { EN: 'Further Study', ID: 'Studi Lanjut' },
  'status.strategicWork': { EN: 'Strategic Overseas Work', ID: 'Kerja Strategis LN' },
  'status.underReview': { EN: 'Under Review', ID: 'Dalam Peninjauan' },
  'common.progress': { EN: 'Contribution Progress', ID: 'Kemajuan Kontribusi' },
  'common.currentLocation': { EN: 'Current Location', ID: 'Lokasi Saat Ini' },
  'common.sector': { EN: 'Contribution Sector', ID: 'Sektor Kontribusi' },
  'common.statusNote': { EN: 'Status Note', ID: 'Catatan Status' },
  'common.contributionYear': { EN: 'Contribution Year', ID: 'Tahun Kontribusi' },
  'common.contributionForm': { EN: 'Form of Contribution', ID: 'Bentuk Kontribusi' },
  'common.verification': { EN: 'Verification', ID: 'Verifikasi' },
  'common.verified': { EN: 'Verified', ID: 'Terverifikasi' },

  'nav.careerHub': { EN: 'Career & Placement Hub', ID: 'Pusat Karier & Penyaluran' },
  'nav.partnerInstitution': { EN: 'Partner Institution', ID: 'Mitra Institusi' },
  'nav.researchThesisHub': { EN: 'Research, Thesis & Dissertation Hub', ID: 'Pusat Riset, Tesis & Disertasi' },
  'nav.panaDashboard': { EN: 'Alumni Service & PANA Dashboard', ID: 'Dashboard Pengabdian Alumni & PANA' },
  'nav.activateTalenta': { EN: 'Activate Your Talenta Profile', ID: 'Aktivasi Profil Talenta' },
  'nav.jobOpportunities': { EN: 'Job Opportunities', ID: 'Lowongan Kerja' },
  'nav.partnerInstitutions': { EN: 'Partner Institutions', ID: 'Mitra Institusi' },
  'nav.openCollaboration': { EN: 'Open for Collaboration', ID: 'Terbuka untuk Kolaborasi' },

  // Role Cards
  'role.awardee': { EN: 'Awardee Ongoing', ID: 'Awardee Aktif' },
  'role.loginRequired': { EN: 'Login Required', ID: 'Wajib Masuk' },
  'role.awardeeDesc': { EN: 'For active LPDP awardees', ID: 'Untuk penerima beasiswa LPDP yang sedang studi' },
  'role.awardeeAction': { EN: 'Login as Awardee', ID: 'Masuk sebagai Awardee' },
  
  'role.cpb': { EN: 'CPB / Transition', ID: 'CPB / Masa Transisi' },
  'role.cpbDesc': { EN: 'For recently graduated awardees entering contribution transition', ID: 'Untuk awardee yang baru lulus dan sedang memasuki masa transisi kontribusi' },
  'role.cpbAction': { EN: 'Login as CPB', ID: 'Masuk sebagai CPB' },

  'role.alumni': { EN: 'Alumni', ID: 'Alumni' },
  'role.alumniDesc': { EN: 'For LPDP alumni', ID: 'Untuk alumni LPDP' },
  'role.alumniAction': { EN: 'Login as Alumni', ID: 'Masuk sebagai Alumni' },

  'role.public': { EN: 'Public Access', ID: 'Akses Publik' },
  'role.noLogin': { EN: 'No Login Required', ID: 'Tanpa Masuk Akun' },
  'role.publicDesc': { EN: 'Explore public transparency data', ID: 'Jelajahi data transparansi publik' },
  'role.publicAction': { EN: 'Explore Transparency', ID: 'Jelajahi Transparansi' },
  
  // Disclaimer
  'disclaimer.publicAccess': { 
    EN: 'Public Access does not require personal data and only displays aggregated, verified, and consent-based transparency information.', 
    ID: 'Akses Publik tidak memerlukan data pribadi dan hanya menampilkan informasi transparansi yang bersifat agregat, terverifikasi, dan berbasis persetujuan.' 
  },
  
  // Privacy Microcopy
  'privacy.loginRequired': { EN: 'Private dashboards and personal records require secure login.', ID: 'Dashboard pribadi dan catatan personal memerlukan login yang aman.' },
  'privacy.hiddenDetails': { EN: 'Individual details are hidden unless the person has given consent.', ID: 'Detail individu disembunyikan kecuali pemilik data telah memberikan persetujuan.' },
  'privacy.informNotExpose': { EN: 'Public transparency should inform, not expose.', ID: 'Transparansi publik seharusnya memberi pemahaman, bukan membuka data pribadi secara tidak etis.' },
  
  // Contribution Tracker
  'tracker.title': { EN: 'Contribution Period Tracker', ID: 'Pelacak Masa Kontribusi' },
  'tracker.formula': { EN: 'Required Contribution Period = 2 × Study Duration', ID: 'Masa Kontribusi Wajib = 2 × Durasi Studi' },
  'tracker.ruleNote': { EN: 'Contribution duration follows the applicable official LPDP rule.', ID: 'Durasi kontribusi mengikuti ketentuan resmi LPDP yang berlaku.' },
  'tracker.overseasNote': { EN: 'Overseas location does not automatically mean non-compliance. Official permission and contribution context must be considered.', ID: 'Berada di luar negeri tidak otomatis berarti tidak patuh. Izin resmi dan konteks kontribusi perlu dipertimbangkan.' },

  // Status Badges
  'status.review': { EN: 'Under Review', ID: 'Dalam Peninjauan' },
  'status.clarification': { EN: 'Needs Clarification', ID: 'Perlu Klarifikasi' },
  'status.verified': { EN: 'Verified', ID: 'Terverifikasi' },
  'status.selfReported': { EN: 'Self-Reported', ID: 'Dilaporkan Mandiri' },
  'status.consentBased': { EN: 'Consent-Based', ID: 'Berbasis Persetujuan' },
  'status.aggregated': { EN: 'Aggregated Data', ID: 'Data Agregat' },
  'status.publicRecord': { EN: 'Public Record', ID: 'Catatan Publik' },

  // Buttons
  'btn.explore': { EN: 'Explore Transparency', ID: 'Jelajahi Transparansi' },
  'btn.viewReports': { EN: 'View Public Reports', ID: 'Lihat Laporan Publik' },
  'btn.loginAlumni': { EN: 'Login as Alumni', ID: 'Masuk sebagai Alumni' },
  'btn.submitUpdate': { EN: 'Submit Update', ID: 'Kirim Pembaruan' },
  'btn.dlPdf': { EN: 'Download PDF Report', ID: 'Unduh Laporan PDF' },
  'btn.viewHistory': { EN: 'View History', ID: 'Lihat Riwayat' },
  'btn.reqCollab': { EN: 'Request Collaboration', ID: 'Ajukan Kolaborasi' },
  'btn.dlAbstract': { EN: 'Download Abstract', ID: 'Unduh Abstrak' },
  'btn.viewPub': { EN: 'View Publication', ID: 'Lihat Publikasi' },
  'btn.learnEthics': { EN: 'Learn About Data Ethics', ID: 'Pelajari Etika Data' },
  'btn.backPublic': { EN: 'Back to Public Dashboard', ID: 'Kembali ke Dashboard Publik' },

  // Dashboard Names
  'dashboard.awardee': { EN: 'Awardee Ongoing Dashboard', ID: 'Dashboard Awardee Aktif' },
  'dashboard.cpb': { EN: 'CPB / Transition Dashboard', ID: 'Dashboard CPB / Masa Transisi' },
  'dashboard.alumni': { EN: 'Alumni Impact Dashboard', ID: 'Dashboard Dampak Alumni' },
  'dashboard.public': { EN: 'Public Transparency Dashboard', ID: 'Dashboard Transparansi Publik' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('EN');

  useEffect(() => {
    const saved = localStorage.getItem('lpdp_lang') as Language;
    if (saved === 'EN' || saved === 'ID') {
      setLanguageState(saved);
    } else {
      const browserLang = navigator.language.toLowerCase().startsWith('id') ? 'ID' : 'EN';
      setLanguageState(browserLang);
      localStorage.setItem('lpdp_lang', browserLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('lpdp_lang', lang);
  };


  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
