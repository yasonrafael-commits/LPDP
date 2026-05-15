import React, { useState } from 'react';

export default function LoginScreen({ role, onNavigate }: { role: 'awardee' | 'cpb' | 'alumni' | 'partner', onNavigate: (s: string, r?: any) => void }) {
  const [method, setMethod] = useState<'sso' | 'email'>('email');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    // Simulate slight delay for login animation
    setTimeout(() => {
      if (role === 'partner') {
        onNavigate('partner-dashboard', role);
      } else {
        onNavigate('dashboard', role);
      }
    }, 400);
  };

  const roleLabels = {
    awardee: { title: 'Awardee Ongoing', color: 'text-primary dark:text-[#60A5FA]', bg: 'bg-primary/10 dark:bg-blue-900/30', demoEmail: 'awardee@demo.lpdp.go.id' },
    cpb: { title: 'CPB / Transition', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30', demoEmail: 'cpb@demo.lpdp.go.id' },
    alumni: { title: 'Alumni', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', demoEmail: 'alumni@demo.lpdp.go.id' },
    partner: { title: 'Partner Institution', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/30', demoEmail: 'partner@demo.lpdp.go.id' },
  };

  const { title, color, bg, demoEmail } = roleLabels[role];

  const handleSSOClick = () => {
    setMethod('sso');
    setIsLoggingIn(true);
    setTimeout(() => {
      if (role === 'partner') {
        onNavigate('partner-dashboard', role);
      } else {
        onNavigate('dashboard', role);
      }
    }, 1500);
  };

  const fillDemoAccount = () => {
    setMethod('email');
    setEmail(demoEmail);
    setPassword('demopassword123');
    setOtp('123456');
    setIsLoggingIn(true);
    setTimeout(() => {
      if (role === 'partner') {
        onNavigate('partner-dashboard', role);
      } else {
        onNavigate('dashboard', role);
      }
    }, 1000);
  };

  return (
    <div className="w-full min-h-screen bg-surface dark:bg-[#0F172A] flex flex-col justify-center items-center p-4 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center items-center">
         <div className="w-[800px] h-[800px] bg-primary/5 dark:bg-primary/5 rounded-full blur-[120px] absolute -top-40 -left-64"></div>
         <div className="w-[600px] h-[600px] bg-secondary/5 dark:bg-secondary/5 rounded-full blur-[100px] absolute bottom-20 -right-40"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto shadow-md mb-6 font-data-tabular">LP</div>
          <h1 className="text-2xl font-bold text-on-surface dark:text-white mb-2">Secure LPDP Login</h1>
          <p className="text-sm text-on-surface-variant dark:text-gray-400">
            Log in to access your private dashboard.
          </p>
        </div>

        <div className="bg-surface-container-lowest dark:bg-[#111827] border border-outline-variant dark:border-gray-800 rounded-3xl p-8 shadow-lg">
          
          <div className={`px-4 py-2 rounded-lg mb-8 flex items-center gap-2 justify-center border border-outline-variant dark:border-gray-700 ${bg}`}>
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant dark:text-gray-400">person</span>
            <span className={`text-xs font-bold uppercase tracking-wider ${color}`}>{title} Access</span>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            
            <div className="space-y-4">
              <button 
                type="button" 
                disabled={isLoggingIn}
                onClick={handleSSOClick}
                className={`w-full py-3.5 px-4 rounded-xl border flex items-center justify-center gap-3 transition font-medium ${method === 'sso' ? 'border-primary bg-primary/5 text-primary dark:border-blue-500 dark:bg-blue-500/10 dark:text-blue-400' : 'border-outline-variant dark:border-gray-700 text-on-surface hover:bg-surface-variant dark:text-gray-300 dark:hover:bg-gray-800'}`}
              >
                {isLoggingIn && method === 'sso' ? (
                  <span className="material-symbols-outlined animate-spin text-[20px]">refresh</span>
                ) : (
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Logo_LPDP.png" className="w-5 h-5 object-contain grayscale" alt="LPDP logo" />
                )}
                {isLoggingIn && method === 'sso' ? 'Verifying Identity...' : 'Verify Identity / LPDP SSO'}
              </button>

              <button 
                type="button" 
                onClick={() => setMethod('email')}
                className={`w-full py-3.5 px-4 rounded-xl border flex items-center justify-center gap-3 transition font-medium ${method === 'email' ? 'border-primary bg-primary/5 text-primary dark:border-blue-500 dark:bg-blue-500/10 dark:text-blue-400' : 'border-outline-variant dark:border-gray-700 text-on-surface hover:bg-surface-variant dark:text-gray-300 dark:hover:bg-gray-800'}`}
              >
                <span className="material-symbols-outlined text-[20px]">mail</span>
                Continue with Registered Email
              </button>
            </div>

            {method === 'email' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="bg-primary/5 dark:bg-blue-500/10 border border-primary/20 p-3 rounded-xl flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                     <span className="material-symbols-outlined text-primary text-[18px]">info</span>
                     <span className="text-xs text-primary dark:text-blue-400 font-medium">Demo account available</span>
                  </div>
                  <button type="button" onClick={fillDemoAccount} className="text-xs font-bold text-white bg-primary hover:bg-primary/90 px-3 py-1.5 rounded-lg transition shadow-sm">Auto-fill</button>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface-variant dark:text-gray-400 block">Email or LPDP ID</label>
                  <input required value={email} onChange={(e) => setEmail(e.target.value)} type="text" className="w-full px-4 py-3 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-on-surface dark:text-white transition" placeholder="you@example.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface-variant dark:text-gray-400 block flex items-center justify-between">
                    Password
                    <a href="#" className="text-primary dark:text-[#60A5FA] text-xs hover:underline">Forgot?</a>
                  </label>
                  <input required value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full px-4 py-3 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-on-surface dark:text-white transition" placeholder="••••••••" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-on-surface-variant dark:text-gray-400 block">Two-Factor Auth Code</label>
                  <input required value={otp} onChange={(e) => setOtp(e.target.value)} type="text" className="w-full px-4 py-3 bg-surface dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-on-surface dark:text-white font-data-tabular tracking-widest transition" placeholder="000000" />
                </div>
              </div>
            )}

            {method === 'email' && (
              <button disabled={isLoggingIn} type="submit" className="w-full py-3.5 bg-primary text-white rounded-xl font-bold shadow-md hover:bg-primary/90 transition flex justify-center items-center gap-2 disabled:opacity-70">
                {isLoggingIn ? <span className="material-symbols-outlined animate-spin">refresh</span> : <span className="material-symbols-outlined text-[18px]">lock_open</span>}
                {isLoggingIn ? 'Authenticating...' : 'Secure Login'}
              </button>
            )}
            
          </form>

        </div>

        <div className="mt-8">
           <div className="flex flex-wrap justify-center items-center gap-4 text-[11px] text-on-surface-variant dark:text-gray-500 font-medium">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">encrypted</span> Encrypted Access</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">verified_user</span> Role-Based Dashboard</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">shield</span> Consent-Based Visibility</span>
           </div>
           <p className="text-center mt-6 text-xs text-on-surface-variant/80 dark:text-gray-500 bg-surface dark:bg-gray-800/50 p-3 rounded-xl border border-outline-variant dark:border-gray-800">
             Your private data is only accessible after secure login. Public dashboards use aggregated or consent-based data only.
           </p>
           
           <button onClick={() => onNavigate('landing')} className="w-full mt-6 text-center text-sm font-bold text-primary dark:text-[#60A5FA] flex items-center justify-center gap-1 hover:underline">
             <span className="material-symbols-outlined text-[16px]">arrow_back</span> Back to Home
           </button>
        </div>

      </div>
    </div>
  );
}
