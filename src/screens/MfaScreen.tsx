import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function MfaScreen({ role, onVerified }: { role: string, onVerified: () => void }) {
  const { language } = useLanguage();
  const isEn = language === 'EN';
  
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      setError(isEn ? 'Please enter the full 6-digit code.' : 'Silakan masukkan 6 digit kode lengkap.');
      return;
    }
    // Simulate API call
    if (fullCode === '123456') {
      setSuccess(true);
      setError('');
      setTimeout(() => {
        onVerified();
      }, 1000);
    } else {
      setError(isEn ? 'Incorrect code. Please try again or use 123456 for demo.' : 'Kode salah. Silakan coba lagi atau gunakan 123456 untuk demo.');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace') {
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);
      if (index > 0) {
        document.getElementById(`mfa-input-${index - 1}`)?.focus();
      }
    } else if (e.key >= '0' && e.key <= '9') {
      const newCode = [...code];
      newCode[index] = e.key;
      setCode(newCode);
      if (index < 5) {
        document.getElementById(`mfa-input-${index + 1}`)?.focus();
      }
    }
  };

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-surface-container-lowest dark:bg-gray-800/80 border border-outline-variant dark:border-gray-700 rounded-3xl p-8 shadow-xl text-center">
        <div className="w-16 h-16 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-[#60A5FA] rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-[32px]">shield_person</span>
        </div>
        
        <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-2">
          {isEn ? 'Verify Your Identity' : 'Verifikasi Identitas Anda'}
        </h2>
        <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-8">
          {isEn 
            ? 'Enter the 6-digit verification code sent to your registered email or authentication app.' 
            : 'Masukkan 6 digit kode verifikasi yang dikirim ke email terdaftar atau aplikasi autentikasi Anda.'}
        </p>

        <div className="flex gap-2 justify-center mb-6">
          {code.map((digit, i) => (
            <input
              key={i}
              id={`mfa-input-${i}`}
              type="text"
              maxLength={1}
              value={digit}
              readOnly // handled by keydown to prevent generic typing issues
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`w-12 h-14 text-center text-xl font-bold rounded-xl border-2 focus:outline-none transition-all ${
                success 
                  ? 'border-green-500 bg-green-50 text-green-700 dark:border-green-500 dark:bg-green-900/20 dark:text-green-400'
                  : error
                    ? 'border-red-500 focus:border-red-500 dark:border-red-800 dark:focus:border-red-500 bg-red-50 dark:bg-red-900/10'
                    : 'border-outline-variant dark:border-gray-600 focus:border-primary dark:focus:border-blue-500 bg-surface dark:bg-gray-700 text-on-surface dark:text-white'
              }`}
            />
          ))}
        </div>

        {error && (
          <p className="text-sm font-bold text-red-600 dark:text-red-400 mb-4 animate-in slide-in-from-top-1">
            {error}
          </p>
        )}

        <button 
          onClick={handleVerify}
          disabled={success}
          className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition shadow-md flex justify-center items-center gap-2 mb-4 disabled:opacity-50"
        >
          {success ? (
            <>
              <span className="material-symbols-outlined">check_circle</span>
              {isEn ? 'Verification Successful' : 'Verifikasi Berhasil'}
            </>
          ) : (
            isEn ? 'Verify' : 'Verifikasi'
          )}
        </button>

        <div className="flex flex-col gap-3 mb-8">
          <button className="text-sm font-bold text-on-surface-variant hover:text-primary dark:text-gray-400 dark:hover:text-[#60A5FA] transition">
            {isEn ? 'Resend Code' : 'Kirim Ulang Kode'}
          </button>
          <button className="text-sm font-medium text-on-surface-variant hover:text-on-surface dark:text-gray-500 dark:hover:text-gray-300 transition">
            {isEn ? 'Use Another Method' : 'Gunakan Metode Lain'}
          </button>
        </div>

        <div className="pt-6 border-t border-outline-variant dark:border-gray-700 flex gap-3 text-center bg-surface-variant/30 p-4 rounded-xl">
           <span className="material-symbols-outlined text-primary dark:text-[#60A5FA] text-[20px] shrink-0 mt-0.5">lock</span>
           <div>
              <p className="text-xs font-bold text-on-surface dark:text-gray-200 mb-1">
                {isEn ? 'Secure Login Environment' : 'Lingkungan Login Aman'}
              </p>
              <p className="text-xs text-on-surface-variant dark:text-gray-500 leading-relaxed">
                {isEn 
                  ? 'Multi-factor authentication helps protect personal, academic, contribution, and verification data.' 
                  : 'Autentikasi multi-faktor membantu melindungi data pribadi, akademik, kontribusi, dan verifikasi.'}
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
