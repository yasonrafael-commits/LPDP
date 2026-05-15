import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  suggestions?: string[];
  note?: string;
}

export default function EmptyState({
  icon,
  title,
  message,
  primaryAction,
  secondaryAction,
  suggestions,
  note
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-outline-variant dark:border-gray-700 bg-surface-container-lowest dark:bg-gray-800/20 rounded-2xl">
      <div className="w-20 h-20 bg-surface-variant dark:bg-gray-800 rounded-full flex items-center justify-center text-on-surface-variant dark:text-gray-400 mb-6">
        <span className="material-symbols-outlined text-[40px]">{icon}</span>
      </div>
      
      <h3 className="text-xl font-bold text-on-surface dark:text-white mb-2">{title}</h3>
      <p className="text-on-surface-variant dark:text-gray-400 max-w-md mb-8 leading-relaxed">
        {message}
      </p>

      {suggestions && suggestions.length > 0 && (
        <div className="text-center bg-surface dark:bg-gray-800/50 p-6 rounded-xl border border-outline-variant dark:border-gray-700 mb-8 max-w-md w-full">
           <h4 className="font-bold text-sm text-on-surface dark:text-white mb-3">Suggested actions:</h4>
           <ul className="space-y-2 text-sm text-on-surface-variant dark:text-gray-400">
             {suggestions.map((suggestion, i) => (
               <li key={i} className="flex items-center gap-2">
                 <span className="material-symbols-outlined text-[16px] text-primary dark:text-[#60A5FA]">check</span>
                 {suggestion}
               </li>
             ))}
           </ul>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        {primaryAction && (
          <button 
            onClick={primaryAction.onClick}
            className="px-6 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition shadow-sm"
          >
            {primaryAction.label}
          </button>
        )}
        {secondaryAction && (
          <button 
            onClick={secondaryAction.onClick}
            className="px-6 py-2.5 bg-surface text-on-surface dark:bg-gray-800 dark:text-white font-bold rounded-xl border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-700 transition"
          >
            {secondaryAction.label}
          </button>
        )}
      </div>

      {note && (
        <p className="mt-8 text-xs text-on-surface-variant dark:text-gray-500 bg-surface-variant/50 dark:bg-gray-800/50 px-4 py-2 rounded-lg flex items-center gap-2">
           <span className="material-symbols-outlined text-[16px]">info</span>
           {note}
        </p>
      )}
    </div>
  );
}
