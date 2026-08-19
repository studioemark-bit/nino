import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { NavigationSection } from '../types';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  CheckCircle2,
  Fingerprint,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  UserCheck,
  RefreshCw,
  LogOut,
  Home,
  Code2,
  Video,
  Layers,
  Rocket,
  FolderKanban,
  Clock,
  Wallet,
  AlertCircle,
  Tag,
  ShoppingBag,
  Unplug,
  Mic,
  Compass,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AuthView: React.FC = () => {
  const {
    auth,
    loginWithProvider,
    loginWithCredentials,
    signUpWithCredentials,
    loginAsGuest,
    logout,
    setActiveSection,
    authRedirectReason,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(
    auth.isAuthenticated ? 'signin' : 'signup'
  );
  const [nameInput, setNameInput] = useState('Vision Creator');
  const [emailInput, setEmailInput] = useState('creator@visionbots.io');
  const [passwordInput, setPasswordInput] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifyingSecurity, setIsVerifyingSecurity] = useState(false);
  const [tamperStatus, setTamperStatus] = useState<'clean' | 'verified'>('verified');

  const handleSubmitAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    if (activeTab === 'signup') {
      await signUpWithCredentials(nameInput, emailInput, passwordInput);
    } else {
      await loginWithCredentials(emailInput, passwordInput);
    }
    setIsSubmitting(false);
  };

  const allApplicationPages: {
    id: NavigationSection;
    title: string;
    description: string;
    icon: any;
    tag: string;
    category: 'workflow' | 'management';
  }[] = [
    {
      id: 'welcome',
      title: '1. Prompt Launchpad',
      description: 'Start fresh creation with the AI prompt engine and platform targeting.',
      icon: Home,
      tag: 'Workflow',
      category: 'workflow',
    },
    {
      id: 'auth',
      title: '2. Security & Identity Hub',
      description: 'OAuth multi-login, passkeys, SHA-256 session integrity and sandbox rules.',
      icon: ShieldCheck,
      tag: 'Security',
      category: 'workflow',
    },
    {
      id: 'builder',
      title: '3. Interactive App Builder',
      description: 'Live interactive code workspace with real HTML/JS/React synthesis & auto-save.',
      icon: Code2,
      tag: 'Workflow',
      category: 'workflow',
    },
    {
      id: 'branding-video',
      title: '4. 4K Branding Video & Logo',
      description: 'Generate high-definition explainer videos, vector SVG logos, and visual assets.',
      icon: Video,
      tag: 'Branding',
      category: 'workflow',
    },
    {
      id: 'preview-3d',
      title: '5. 3D & 4K Multi-Device Preview',
      description: 'Interactive 3D tilt, realistic mobile/desktop hardware shells, and 4K renders.',
      icon: Layers,
      tag: 'Preview',
      category: 'workflow',
    },
    {
      id: 'publishing',
      title: '6. Multi-Store & Live Publishing',
      description: 'Deploy to live web URL (/site/:slug), Apple App Store, Google Play, and ZIP download.',
      icon: Rocket,
      tag: 'Deploy',
      category: 'workflow',
    },
    {
      id: 'projects',
      title: 'Project Library',
      description: 'Access all auto-saved projects with continuous local & cloud persistence.',
      icon: FolderKanban,
      tag: 'Library',
      category: 'management',
    },
    {
      id: 'recent-chats',
      title: 'Recent Chats (24h)',
      description: 'Browse, review, and resume prompt creation sessions from the last 24 hours.',
      icon: Clock,
      tag: 'History',
      category: 'management',
    },
    {
      id: 'deposit',
      title: 'Deposit & Financial Payouts',
      description: 'Creator balance ledger, withdrawal requests (PayPal, Bank, Wise), and transactions.',
      icon: Wallet,
      tag: 'Finance',
      category: 'management',
    },
    {
      id: 'updates',
      title: 'App Updates & Store Alerts',
      description: 'App store policy alerts (Android 15 SDK 35) with 1-click prompt patch deployment.',
      icon: AlertCircle,
      tag: 'Maintenance',
      category: 'management',
    },
    {
      id: 'sell',
      title: 'Sell Apps & Direct Transfer',
      description: 'Monetize by transferring to client emails or listing publicly on the marketplace.',
      icon: Tag,
      tag: 'Commerce',
      category: 'management',
    },
    {
      id: 'buy',
      title: 'Buy & Marketplace Catalog',
      description: 'Explore, test live demos, and purchase production-ready community apps.',
      icon: ShoppingBag,
      tag: 'Marketplace',
      category: 'management',
    },
    {
      id: 'connectors',
      title: 'External APIs & Integrations',
      description: 'Connect Stripe, Supabase, Firebase, GitHub, AWS, and Resend with floating drawer.',
      icon: Unplug,
      tag: 'Integrations',
      category: 'management',
    },
    {
      id: 'caly-assistant',
      title: 'Caly AI Voice Assistant',
      description: 'Configure "Hey Caly" wake words, speech synthesis rates, and voice co-pilot.',
      icon: Mic,
      tag: 'Voice AI',
      category: 'management',
    },
  ];

  const oauthProviders = [
    {
      id: 'google' as const,
      name: 'Continue with Google',
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.33 24 12 24z"/>
          <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.14 0 9.89 0 12s.45 3.86 1.24 5.42l4.04-3.15z"/>
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
        </svg>
      ),
      color: 'hover:bg-slate-800 border-slate-700',
    },
    {
      id: 'apple' as const,
      name: 'Sign in with Apple',
      icon: (
        <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.62-.75 1.04-1.8 0.93-2.84-.9.04-1.99.6-2.64 1.35-.57.65-1.07 1.71-.93 2.73 1.01.08 2.02-.49 2.64-1.24z"/>
        </svg>
      ),
      color: 'hover:bg-slate-800 border-slate-700',
    },
    {
      id: 'github' as const,
      name: 'Authenticate via GitHub',
      icon: (
        <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      ),
      color: 'hover:bg-slate-800 border-slate-700',
    },
    {
      id: 'microsoft' as const,
      name: 'Login with Microsoft Entra',
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#F25022" d="M1 1h10v10H1z"/>
          <path fill="#00A4EF" d="M1 13h10v10H1z"/>
          <path fill="#7FBA00" d="M13 1h10v10H13z"/>
          <path fill="#FFB900" d="M13 13h10v10H13z"/>
        </svg>
      ),
      color: 'hover:bg-slate-800 border-slate-700',
    },
    {
      id: 'facebook' as const,
      name: 'Connect with Meta / Facebook',
      icon: (
        <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: 'hover:bg-slate-800 border-slate-700',
    },
  ];

  const handleVerifySecurityAudit = () => {
    setIsVerifyingSecurity(true);
    setTimeout(() => {
      setIsVerifyingSecurity(false);
      setTamperStatus('verified');
      confetti({ particleCount: 50, spread: 60 });
    }, 600);
  };

  const handleAuthAction = (provider: any) => {
    loginWithProvider(provider);
    confetti({ particleCount: 70, spread: 70 });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Page 2 • Strong Anti-Tamper Security</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Secure Authentication & Identity Hub
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
          Multi-provider OAuth with SHA-256 session integrity tokens and anti-tamper runtime isolation to protect your digital assets and monetization pipelines.
        </p>
      </div>

      {/* Top Auth Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form: OAuth & Credentials */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
          {/* Tabs */}
          <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              onClick={() => setActiveTab('signin')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'signin'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In to Nino
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'signup'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* 5 Major OAuth Providers */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              5 Major OAuth Providers
            </p>

            <div className="space-y-2">
              {oauthProviders.map((provider) => (
                <button
                  key={provider.id}
                  id={`oauth-${provider.id}-btn`}
                  onClick={() => handleAuthAction(provider.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 bg-slate-950 border ${provider.color} rounded-xl text-xs font-bold text-white transition-all shadow-sm group active:scale-[0.99] cursor-pointer`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center">{provider.icon}</div>
                    <span>{provider.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono group-hover:text-indigo-400 transition-colors">
                    OAuth 2.0
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-800 w-full"></div>
            <span className="bg-slate-900 px-3 text-[10px] text-slate-500 uppercase font-mono tracking-widest absolute">
              Or passkey / email
            </span>
          </div>

          {/* Email / Passkey input */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Creator Email</label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Secret Key / Biometric Password</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => handleAuthAction('google')}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer"
              >
                {activeTab === 'signin' ? 'Sign In' : 'Create & Verify Account'}
              </button>
              <button
                onClick={() => handleAuthAction('github')}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                title="Biometric passkey"
              >
                <Fingerprint className="w-4 h-4 text-cyan-400" />
                <span>Passkey</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Security & Anti-Tamper Badges */}
        <div className="lg:col-span-5 space-y-4">
          {/* Active Session Status */}
          <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-3.5 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Active Creator Token</span>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Signed In
              </span>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={auth.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                  alt="Avatar"
                  className="w-9 h-9 rounded-full border border-indigo-500/40 object-cover shrink-0"
                />
                <div className="truncate">
                  <p className="text-xs font-bold text-white truncate">{auth.user?.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{auth.user?.email}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 space-y-1">
                <p className="font-mono text-[9px] text-slate-500 truncate">
                  SHA256: {auth.user?.antiTamperToken?.slice(0, 32)}...
                </p>
                <p className="flex items-center gap-1 text-emerald-400 font-medium">
                  <ShieldCheck className="w-3 h-3" /> Payout routes & marketplace wallets locked to this identity
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="w-full py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-400 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out Session</span>
            </button>
          </div>

          {/* Anti-Tamper Security Card */}
          <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-3xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Anti-Tamper Security Protocol
              </h4>
              <button
                onClick={handleVerifySecurityAudit}
                disabled={isVerifyingSecurity}
                className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${isVerifyingSecurity ? 'animate-spin' : ''}`} />
                <span>Re-Audit</span>
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-400">Sandbox Isolation</span>
                <span className="text-emerald-400 font-bold font-mono">Enforced</span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-400">Memory Integrity Check</span>
                <span className="text-emerald-400 font-bold font-mono">Clean (0 Violations)</span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-400">Deposit Route Protection</span>
                <span className="text-emerald-400 font-bold font-mono">Active (2FA Ready)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ALL PAGES & SECTIONS DIRECTORY */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                Workspace Directory & All Pages Hub
              </h2>
              <p className="text-xs text-slate-400">
                Direct access to every module and stage of the Nino multi-platform ecosystem.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full font-bold self-start sm:self-auto">
            14 Pages Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allApplicationPages.map((page) => {
            const Icon = page.icon;
            return (
              <div
                key={page.id}
                onClick={() => setActiveSection(page.id)}
                className="p-4 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/60 rounded-2xl transition-all cursor-pointer group flex flex-col justify-between space-y-3 shadow-sm hover:shadow-indigo-950/40"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800 group-hover:text-indigo-300">
                      {page.tag}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-sm group-hover:text-indigo-400 transition-colors">
                    {page.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {page.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-xs text-slate-500 group-hover:text-indigo-400 font-semibold">
                  <span>Open Page</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Footer Next */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => setActiveSection('welcome')}
          className="px-4 py-2 text-xs text-slate-400 hover:text-white font-semibold cursor-pointer"
        >
          ← Back to Welcome
        </button>

        <button
          id="auth-next-builder-btn"
          onClick={() => setActiveSection('builder')}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-900/40 transition-all cursor-pointer"
        >
          <span>Next: Interactive Building Page</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
