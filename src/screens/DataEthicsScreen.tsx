import React from 'react';

export default function DataEthicsScreen() {
  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] animate-in fade-in duration-300 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white mb-4">Data Ethics & Privacy</h1>
          <p className="text-lg text-on-surface-variant dark:text-gray-400 leading-relaxed max-w-3xl">
            Transparency must not compromise individual privacy or safety. Learn how LPDP balances public accountability with responsible data disclosure.
          </p>
        </header>

        {/* Contribution Period specific ethics section as requested */}
        <section className="space-y-6 scroll-mt-24" id="service-obligation">
          <div className="flex items-center gap-4 border-b border-outline-variant dark:border-gray-800 pb-4">
             <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center">
               <span className="material-symbols-outlined text-[24px]">policy</span>
             </div>
             <h2 className="text-2xl font-bold text-on-surface dark:text-white">Contribution Period Transparency</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-on-surface dark:text-white mb-3 text-lg">No Public Shaming</h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed mb-4">
                The purpose of the contribution tracker is institutional transparency and statistical clarity, not exposing individuals to public harassment. We do not publish "blacklists" or allow the public to search for non-compliant individuals by name.
              </p>
              <div className="bg-surface border border-outline-variant dark:bg-gray-800/50 dark:border-gray-700 p-3 rounded-lg text-xs text-on-surface-variant dark:text-gray-500 italic">
                Rule: Names are only shown for compliant/active alumni who have explicitly opted in to share their contribution story.
              </div>
            </div>

            <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-on-surface dark:text-white mb-3 text-lg">Nuanced Categorization</h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed mb-4">
                We avoid binary "Return vs Did Not Return" labels. The system recognizes CPB Transition periods, Official Policy Permissions (like postdocs or working in multilateral organizations), and Administrative Reviews.
              </p>
              <div className="bg-surface border border-outline-variant dark:bg-gray-800/50 dark:border-gray-700 p-3 rounded-lg text-xs text-on-surface-variant dark:text-gray-500 italic">
                Rule: "Under Review" does not mean non-compliant. It means verification is ongoing.
              </div>
            </div>
            
            <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm md:col-span-2">
              <h3 className="font-bold text-on-surface dark:text-white mb-3 text-lg flex items-center gap-2">
                 <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[20px]">verified_user</span>
                 Alumni Control & Consent
              </h3>
              <p className="text-sm text-on-surface-variant dark:text-gray-400 leading-relaxed mb-4">
                Alumni have control over how their detailed service records are displayed via the Consent Dashboard. While the aggregate status is necessary for public reporting, the narrative details and personal identifiers are strictly opt-in.
              </p>
              <ul className="text-sm text-on-surface-variant dark:text-gray-400 space-y-2 list-disc pl-5">
                <li>Aggregate statistics are always public.</li>
                <li>Alumni profiles in the Directory only show verified/compliant status if consent is granted.</li>
                <li>Non-compliant or "Pending Review" individuals are hidden from public search indices.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Existing Data Ethics content can follow here... */}
        <section className="space-y-6 border-t border-outline-variant dark:border-gray-800 pt-12">
            <h2 className="text-2xl font-bold text-on-surface dark:text-white">Public Contribution History Ethics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">1. Consent-Based Detail</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">Individual names, LinkedIn links, detailed history, and collaboration status appear only when the person has given consent or when the information is verified public record.</p>
              </div>
              
              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">2. Aggregated by Default</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">If consent is not available, data appears only in aggregated charts and summaries.</p>
              </div>

              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">3. Safe Collaboration</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">Collaboration requests are sent through the platform without exposing private contact details.</p>
              </div>

              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">4. No Public Shaming</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">Contribution status is shown with context and should not be used to shame or rank alumni.</p>
              </div>

              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">5. Public Value, Not Surveillance</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">The purpose is to show contribution, learning, research, and impact, not to monitor people unfairly.</p>
              </div>
              
              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">6. Research Context</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">A thesis or capstone project should be understood as potential public value, not automatically as completed real-world impact.</p>
              </div>
              
              <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-on-surface dark:text-white mb-2">7. Verification Labels</h3>
                <p className="text-sm text-on-surface-variant dark:text-gray-400">Every record should show whether it is verified, public record, self-reported, consent-based, or under review.</p>
              </div>

            </div>
            
            <h2 className="text-2xl font-bold text-on-surface dark:text-white mt-12">General Data Principles</h2>
            <div className="bg-surface-container dark:bg-gray-800/30 p-6 rounded-2xl border border-outline-variant dark:border-gray-700 text-sm text-on-surface-variant dark:text-gray-400">
               <p>The LPDP Transparency Center follows strict data minimization, purpose limitation, and storage limitation principles aligned with primary national and international data privacy laws.</p>
            </div>
        </section>

      </div>
    </div>
  );
}

