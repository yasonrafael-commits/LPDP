import React, { useState } from 'react';

export default function AdminPolicyRuleManagerScreen() {
  const [activeRule, setActiveRule] = useState('2N');
  
  const rules = [
    {
      id: '2N',
      name: 'Current General Alumni Contribution Rule',
      formula: '2N',
      multiplier: 2,
      additionalYears: 0,
      policySource: 'Official LPDP contribution guidance',
      program: 'All Standard Programs',
      batch: 'All Current Batches',
      effectiveDate: '2025-01-01',
      status: 'Active',
      notes: 'Two times the study duration. Default rule for general alumni.'
    },
    {
      id: '2N+1',
      name: 'Legacy / Specific Category Rule',
      formula: '2N+1',
      multiplier: 2,
      additionalYears: 1,
      policySource: 'Prior LPDP policy or specific agency requirement',
      program: 'Specific ASN/TNI/POLRI or selected older cohorts',
      batch: 'Prior to 2024 (as applicable)',
      effectiveDate: '2013-01-01',
      status: 'Special Case',
      notes: 'Two times the study duration plus one year. Used for specific contexts.'
    }
  ];

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-[1000px] mx-auto space-y-8">
        
        <header className="border-b border-outline-variant dark:border-gray-800 pb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">Policy Rule Manager</h1>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-gray-400">
            Configure the administrative rules governing the Alumni Contribution Period to support flexible policy changes and special legacy cohorts.
          </p>
        </header>

        <section className="bg-surface-container-low dark:bg-gray-800/50 rounded-2xl border border-outline-variant dark:border-gray-700 p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-on-surface dark:text-white flex items-center gap-2">
               <span className="material-symbols-outlined text-primary dark:text-[#60A5FA]">gavel</span>
               Active Contribution Rules
            </h2>
            <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition shadow-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">add</span> New Custom Rule
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map(rule => (
              <div key={rule.id} className={`p-5 rounded-xl border-2 transition ${activeRule === rule.id ? 'bg-primary/5 border-primary dark:bg-blue-900/20 dark:border-blue-500' : 'bg-surface border-outline-variant dark:bg-gray-900 dark:border-gray-700'} relative`}>
                 {activeRule === rule.id && (
                   <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                     Default Rule
                   </div>
                 )}
                 <h3 className="font-bold text-lg text-on-surface dark:text-white mb-1 pr-24">{rule.name}</h3>
                 <p className="text-xs text-on-surface-variant dark:text-gray-500 mb-4 font-mono bg-surface-variant dark:bg-gray-800 inline-block px-2 py-1 rounded">
                   Formula: {rule.formula}
                 </p>
                 
                 <div className="space-y-2 text-sm text-on-surface-variant dark:text-gray-400 mb-6">
                   <div className="flex justify-between border-b border-outline-variant dark:border-gray-800 pb-1">
                     <span>Multiplier:</span>
                     <span className="font-medium text-on-surface dark:text-gray-200">{rule.multiplier}x Study Duration</span>
                   </div>
                   <div className="flex justify-between border-b border-outline-variant dark:border-gray-800 pb-1">
                     <span>Additional Years:</span>
                     <span className="font-medium text-on-surface dark:text-gray-200">+{rule.additionalYears} Year(s)</span>
                   </div>
                   <div className="flex justify-between border-b border-outline-variant dark:border-gray-800 pb-1">
                     <span>Applicable To:</span>
                     <span className="font-medium text-on-surface dark:text-gray-200">{rule.program}</span>
                   </div>
                   <div className="flex justify-between border-b border-outline-variant dark:border-gray-800 pb-1">
                     <span>Status:</span>
                     <span className={`font-bold ${rule.status === 'Active' ? 'text-green-600 dark:text-green-400' : 'text-orange-500'}`}>{rule.status}</span>
                   </div>
                 </div>

                 <p className="text-xs text-on-surface-variant dark:text-gray-500 italic mb-4 leading-relaxed line-clamp-2">
                   "{rule.notes}"
                 </p>

                 <div className="flex gap-2 text-xs font-bold w-full">
                    <button onClick={() => setActiveRule(rule.id)} className={`flex-1 py-1.5 rounded-lg border ${activeRule === rule.id ? 'bg-primary text-white border-primary cursor-default' : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-variant dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700'}`}>
                      {activeRule === rule.id ? 'Default Active' : 'Set as Default'}
                    </button>
                    <button className="px-3 py-1.5 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-variant dark:border-gray-600 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700">
                      Edit
                    </button>
                 </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface-container-low dark:bg-gray-800/50 rounded-2xl border border-outline-variant dark:border-gray-700 p-6 md:p-8 space-y-6">
           <h2 className="text-xl font-bold text-on-surface dark:text-white mb-2">Policy Documents</h2>
           <p className="text-sm text-on-surface-variant dark:text-gray-400 max-w-2xl">
             Upload official policy foundation documents or Letters of Consent references to ensure all calculation rules map directly to verifiable public directives.
           </p>

           <div className="border-2 border-dashed border-outline-variant dark:border-gray-700 bg-surface dark:bg-gray-900 rounded-xl p-8 flex flex-col items-center justify-center text-center">
             <span className="material-symbols-outlined text-4xl text-on-surface-variant dark:text-gray-500 mb-3">cloud_upload</span>
             <p className="text-sm font-bold text-on-surface dark:text-white mb-1">Drag and drop policy document</p>
             <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-4">PDF, DOCX accepted. Maximum 10MB.</p>
             <button className="px-4 py-2 border border-outline-variant dark:border-gray-600 dark:text-gray-300 rounded hover:bg-surface-variant dark:hover:bg-gray-800 transition text-sm font-bold">
               Browse Files
             </button>
           </div>
        </section>

      </div>
    </div>
  );
}
