import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ActivateAccountScreen({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const { t, language } = useLanguage();
  const isEn = language === 'EN';
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 rounded-3xl p-8 shadow-lg animate-in fade-in zoom-in-95 duration-300">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl mx-auto flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-[32px]">how_to_reg</span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-2">{t('nav.activateTalenta')}</h2>
          <p className="text-sm text-on-surface-variant dark:text-gray-400">
            {isEn ? 'Activate your profile using your registered LPDP identity to access career, contribution, and collaboration features.' : 'Aktivasi profil Anda menggunakan identitas LPDP terdaftar untuk mengakses fitur karier, kontribusi, dan kolaborasi.'}
          </p>
        </div>

        {step === 1 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-xl mb-4">
              <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">
                {isEn ? 'Activation is available for LPDP alumni and awardees who are expected to graduate soon.' : 'Aktivasi tersedia untuk alumni dan penerima beasiswa LPDP yang akan segera lulus.'}
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-gray-200 mb-1">
                NIK (Nomor Induk Kependudukan)
              </label>
              <input 
                type="text" 
                required 
                className="w-full px-4 py-3 rounded-xl bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                placeholder="16 digit NIK"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-gray-200 mb-1">
                Registered LPDP Email
              </label>
              <input 
                type="email" 
                required 
                className="w-full px-4 py-3 rounded-xl bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                placeholder="email@example.com"
              />
            </div>

            <div className="flex items-start gap-2 mt-4 text-xs text-on-surface-variant dark:text-gray-500">
              <span className="material-symbols-outlined text-[16px] text-green-500 shrink-0">lock</span>
              <p>{isEn ? 'Your identity information is used only for secure verification and is not displayed publicly.' : 'Informasi identitas Anda hanya digunakan untuk verifikasi aman dan tidak ditampilkan secara publik.'}</p>
            </div>

            <button type="submit" className="w-full py-3.5 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90 transition mt-6">
              {isEn ? 'Continue' : 'Lanjutkan'}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/30 rounded-xl text-center">
              <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[32px] mb-2">mark_email_read</span>
              <p className="text-sm font-bold text-green-800 dark:text-green-300">
                {isEn ? 'Verification email sent!' : 'Email verifikasi terkirim!'}
              </p>
              <p className="text-xs text-green-700 dark:text-green-400 mt-1">
                {isEn ? 'Please check your registered LPDP email for the activation code.' : 'Silakan periksa email LPDP terdaftar Anda untuk kode aktivasi.'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-gray-200 mb-1">
                {isEn ? 'Verification Code' : 'Kode Verifikasi'}
              </label>
              <input 
                type="text" 
                required 
                className="w-full px-4 py-3 rounded-xl bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-center text-lg tracking-[0.5em] font-mono transition"
                placeholder="------"
                maxLength={6}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-gray-200 mb-1">
                {isEn ? 'Create Password' : 'Buat Password'}
              </label>
              <input 
                type="password" 
                required 
                className="w-full px-4 py-3 rounded-xl bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                placeholder="********"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-gray-200 mb-1">
                {isEn ? 'Your Role' : 'Peran Anda'}
              </label>
              <select className="w-full px-4 py-3 rounded-xl bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 text-on-surface dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition">
                <option>Alumni</option>
                <option>Awardee Near Graduation</option>
                <option>CPB / Transition</option>
              </select>
            </div>

            <button onClick={() => onNavigate('login-alumni')} className="w-full py-3.5 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-primary/90 transition mt-6">
              {isEn ? 'Activate Account' : 'Aktivasi Akun'}
            </button>

            <button className="w-full py-2 text-sm font-bold text-on-surface-variant hover:text-primary dark:text-gray-400 transition text-center">
              {isEn ? 'Resend Confirmation Email' : 'Kirim Ulang Email Konfirmasi'}
            </button>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-outline-variant dark:border-gray-700 text-center">
          <p className="text-sm font-medium text-on-surface dark:text-gray-300">
            {isEn ? 'Already activated?' : 'Sudah aktivasi?'}
            <button onClick={() => onNavigate('login-alumni')} className="ml-2 text-primary dark:text-blue-400 font-bold hover:underline">
              {isEn ? 'Log in here' : 'Masuk di sini'}
            </button>
          </p>
          <a href="#" className="inline-block mt-4 text-xs font-bold text-on-surface-variant hover:text-primary transition underline decoration-dotted">
            {isEn ? 'Need Help?' : 'Butuh Bantuan?'}
          </a>
        </div>

      </div>
    </div>
  );
}
