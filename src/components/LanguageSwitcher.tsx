import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex bg-surface-variant/50 dark:bg-gray-800/50 rounded-lg p-0.5 border border-outline-variant/30 dark:border-gray-700">
      <button
        onClick={() => setLanguage('EN')}
        className={`px-2 py-1 text-xs font-bold rounded-md transition-colors ${
          language === 'EN'
            ? 'bg-primary/10 text-primary dark:bg-[#D4AF37]/20 dark:text-[#D4AF37] shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-gray-200'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('ID')}
        className={`px-2 py-1 text-xs font-bold rounded-md transition-colors ${
          language === 'ID'
            ? 'bg-primary/10 text-primary dark:bg-[#D4AF37]/20 dark:text-[#D4AF37] shadow-sm'
            : 'text-on-surface-variant hover:text-on-surface dark:text-gray-400 dark:hover:text-gray-200'
        }`}
      >
        ID
      </button>
    </div>
  );
}
