import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ExportProgressModal({ onClose }: { onClose: () => void }) {
  const { language } = useLanguage();
  const isEn = language === 'EN';
  
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  const steps = [
    isEn ? 'Collecting selected data...' : 'Mengumpulkan data yang dipilih...',
    isEn ? 'Preparing charts...' : 'Menyiapkan grafik...',
    isEn ? 'Applying language preference...' : 'Menerapkan preferensi bahasa...',
    isEn ? 'Adding methodology notes...' : 'Menambahkan catatan metodologi...',
    isEn ? 'Finalizing PDF...' : 'Menyelesaikan PDF...'
  ];

  useEffect(() => {
    let currentStep = 0;
    
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setStatus('success');
          return 100;
        }
        
        const newProgress = p + 2;
        const mappedStep = Math.floor((newProgress / 100) * steps.length);
        if (mappedStep !== currentStep && mappedStep < steps.length) {
          currentStep = mappedStep;
          setStep(mappedStep);
        }
        
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 dark:bg-gray-900/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-surface dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-3xl p-8 max-w-md w-full shadow-2xl relative text-center">
        
        {!status.includes('success') && (
          <button onClick={onClose} className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-white transition">
            <span className="material-symbols-outlined">close</span>
          </button>
        )}

        <div className="mb-6 h-16 flex items-center justify-center">
          {status === 'loading' && <div className="w-10 h-10 border-4 border-primary border-t-transparent dark:border-[#60A5FA] rounded-full animate-spin"></div>}
          {status === 'success' && <span className="material-symbols-outlined text-green-500 text-[56px] drop-shadow-sm">check_circle</span>}
          {status === 'error' && <span className="material-symbols-outlined text-error dark:text-red-400 text-[56px] drop-shadow-sm">error</span>}
        </div>

        <h3 className="text-xl font-bold text-on-surface dark:text-white mb-2">
          {status === 'loading' && (isEn ? 'Generating Your Report' : 'Menghasilkan Laporan Anda')}
          {status === 'success' && (isEn ? 'Report Ready' : 'Laporan Selesai')}
          {status === 'error' && (isEn ? 'Report Could Not Be Generated' : 'Laporan Tidak Dapat Dihasilkan')}
        </h3>

        {status === 'loading' && (
          <>
            <p className="text-sm text-on-surface-variant dark:text-gray-400 mb-6 h-5">
              {steps[Math.min(step, steps.length - 1)]}
            </p>
            
            <div className="w-full bg-surface-variant dark:bg-gray-700 h-2 rounded-full overflow-hidden mb-2">
               <div className="bg-primary dark:bg-[#60A5FA] h-full transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-xs font-bold text-primary dark:text-[#60A5FA]">{progress}%</p>
          </>
        )}

        {status === 'success' && (
          <div className="mt-8 flex flex-col gap-3">
             <button onClick={onClose} className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition shadow-sm flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-[18px]">download</span>
               {isEn ? 'Download PDF' : 'Unduh PDF'}
             </button>
             <button onClick={onClose} className="w-full py-3 bg-surface-variant text-on-surface dark:bg-gray-700 dark:text-white font-bold rounded-xl hover:opacity-90 transition flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-[18px]">preview</span>
               {isEn ? 'Preview Report' : 'Pratinjau Laporan'}
             </button>
             <button onClick={onClose} className="w-full py-3 bg-transparent text-primary dark:text-[#60A5FA] font-bold rounded-xl hover:bg-primary/10 transition flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-[18px]">share</span>
               {isEn ? 'Share Link' : 'Bagikan Tautan'}
             </button>
          </div>
        )}

        {status === 'error' && (
          <div className="mt-8 flex flex-col gap-3">
             <button onClick={() => { setStatus('loading'); setProgress(0); setStep(0); }} className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition shadow-sm flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-[18px]">refresh</span>
               {isEn ? 'Try Again' : 'Coba Lagi'}
             </button>
             <button onClick={onClose} className="w-full py-3 bg-surface-variant text-on-surface dark:bg-gray-700 dark:text-white font-bold rounded-xl hover:bg-surface-variant/80 transition flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-[18px]">description</span>
               {isEn ? 'Export Summary Only' : 'Hanya Ekspor Ringkasan'}
             </button>
          </div>
        )}

      </div>
    </div>
  );
}
