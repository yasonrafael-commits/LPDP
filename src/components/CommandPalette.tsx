import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function CommandPalette({ onClose, onNavigate }: { onClose: () => void, onNavigate: (s: string) => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const results = [
    { id: '1', title: 'Alumni Contribution: Education Technology', category: 'Alumni Profile', status: 'Consent-Based Public Summary', target: 'alumni', date: 'May 2026' },
    { id: '2', title: 'Research Output: Public Health Policy', category: 'Research Impact', status: 'Verified', target: 'research', date: 'April 2026' },
    { id: '3', title: 'Regional Report: NTT Contribution Summary', category: 'Regional Impact', status: 'Published', target: 'regional-map', date: 'May 2026' },
    { id: '4', title: 'Alumni Obligation Explainer', category: 'Policy Explainer', status: 'Plain-Language Summary', target: 'dashboard', date: 'May 2026' }
  ].filter(r => r.title.toLowerCase().includes(query.toLowerCase()) || r.category.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:px-0">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-surface dark:bg-[#111827] rounded-2xl shadow-2xl border border-outline-variant dark:border-gray-700 overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-200">
        
        <div className="flex items-center px-4 py-4 border-b border-outline-variant dark:border-gray-800">
          <span className="material-symbols-outlined text-on-surface-variant dark:text-gray-400 mr-3">search</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent outline-none text-lg text-on-surface dark:text-white placeholder:text-on-surface-variant/50 dark:placeholder:text-gray-500"
            placeholder={language === 'EN' ? "Search pages, reports, research, regions, or help..." : "Cari halaman, laporan, riset, wilayah, atau bantuan..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
            }}
          />
          <kbd className="hidden sm:inline-block px-2 py-1 text-xs font-mono text-on-surface-variant dark:text-gray-400 bg-surface-container-low dark:bg-gray-800 rounded border border-outline-variant dark:border-gray-700">ESC</kbd>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {query.length === 0 && (
            <div className="px-4 py-6 text-center text-on-surface-variant dark:text-gray-500">
              <p>Type to search across alumni, research outputs, reports, and public policies.</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {['Alumni Profiles', 'Ongoing Awardees', 'Research Outputs', 'Contribution Reports'].map((cat) => (
                  <span key={cat} className="px-3 py-1 bg-surface-container dark:bg-gray-800 rounded-full text-xs cursor-pointer hover:bg-surface-variant dark:hover:bg-gray-700 transition" onClick={() => setQuery(cat)}>
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {query.length > 0 && results.length === 0 && (
            <div className="px-4 py-8 text-center text-on-surface-variant dark:text-gray-500">
              <span className="material-symbols-outlined text-4xl mb-2 opacity-50">search_off</span>
              <p>No results found for "{query}"</p>
            </div>
          )}

          {query.length > 0 && results.length > 0 && (
            <div className="space-y-1">
              <div className="px-3 py-2 text-xs font-semibold text-on-surface-variant dark:text-gray-400 uppercase tracking-wider">Search Results</div>
              {results.map((result) => (
                <div 
                  key={result.id} 
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-container dark:hover:bg-gray-800 cursor-pointer group transition-colors"
                  onClick={() => {
                    onNavigate(result.target);
                    onClose();
                  }}
                >
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-[#60A5FA]">
                      <span className="material-symbols-outlined text-[20px]">
                        {result.category.includes('Alumni') ? 'person' : result.category.includes('Research') ? 'biotech' : result.category.includes('Regional') ? 'map' : 'description'}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-on-surface dark:text-gray-200 group-hover:text-primary dark:group-hover:text-white transition-colors">{result.title}</h4>
                      <p className="text-xs text-on-surface-variant dark:text-gray-400 mt-0.5">{result.status} • Updated {result.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:block text-xs px-2 py-1 bg-surface-container-high dark:bg-gray-700 text-on-surface dark:text-gray-300 rounded text-nowrap">{result.category}</span>
                    <button className="text-xs font-bold text-primary dark:text-[#60A5FA] px-3 py-1.5 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors">
                      Open
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="px-4 py-3 bg-surface-container-lowest dark:bg-gray-900 border-t border-outline-variant dark:border-gray-800 flex items-center justify-between text-xs text-on-surface-variant dark:text-gray-500">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">keyboard_return</span> to select</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">arrow_upward</span><span className="material-symbols-outlined text-[14px]">arrow_downward</span> to navigate</span>
          </div>
          <div>LPDP Transparency Center Search</div>
        </div>
      </div>
    </div>
  );
}
