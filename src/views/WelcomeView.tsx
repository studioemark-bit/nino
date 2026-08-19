import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PlatformType } from '../types';
import {
  Sparkles,
  ArrowRight,
  Smartphone,
  Globe,
  Layers,
  Zap,
  ShieldCheck,
  Video,
  Rocket,
  Plus,
} from 'lucide-react';

export const WelcomeView: React.FC = () => {
  const {
    createNewProject,
    generateAppFromPrompt,
    setActiveSection,
    auth,
    setPendingPrompt,
    setAuthRedirectReason,
    loginAsGuest,
  } = useApp();
  const [promptInput, setPromptInput] = useState('');
  const [platform, setPlatform] = useState<PlatformType>('hybrid');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStart = async () => {
    const textToUse = promptInput.trim() || 'A modern responsive multi-platform web & mobile app';

    // Force sign-in/sign-up gate if not logged in
    if (!auth.isAuthenticated) {
      setPendingPrompt({ prompt: textToUse, platform });
      setAuthRedirectReason('🔒 Authentication Required: Please sign in or create an account to synthesize and build your application.');
      setActiveSection('auth');
      return;
    }

    setIsSubmitting(true);
    await createNewProject(textToUse, platform);
    await generateAppFromPrompt(textToUse, platform);
    setIsSubmitting(false);
  };

  const handleOpenStudio = () => {
    if (!auth.isAuthenticated) {
      setAuthRedirectReason('🔒 Authentication Required: Please sign in or create an account to access the Interactive Builder Studio.');
      setActiveSection('auth');
    } else {
      setActiveSection('builder');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Top Banner / Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-950 border border-slate-800 p-6 sm:p-10 lg:p-12 shadow-2xl shadow-indigo-950/40 space-y-6">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Nino Engine by Vision Bots • Production App & Web Builder</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Create, Preview, Publish & Monetize{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400">
              Apps & Websites
            </span>{' '}
            with Pure Prompts.
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Turn plain English prompts into production-ready web apps, native iOS/Android packages, and desktop software. Includes live 3D/4K simulation, AI logo/video generation, built-in marketplace selling, and the Caly voice assistant.
          </p>

          {/* Interactive Prompt Creator Box */}
          <div className="p-3 bg-slate-950/90 border border-slate-800 rounded-2xl shadow-xl space-y-3 pt-4">
            {/* Platform Selector Tabs */}
            <div className="flex items-center gap-2 p-1 bg-slate-900/90 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setPlatform('hybrid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  platform === 'hybrid'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Hybrid (Web + Mobile)</span>
              </button>
              <button
                type="button"
                onClick={() => setPlatform('mobile')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  platform === 'mobile'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile App</span>
              </button>
              <button
                type="button"
                onClick={() => setPlatform('web')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  platform === 'web'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Web Application</span>
              </button>
            </div>

            {/* Prompt input field */}
            <div className="flex flex-col sm:flex-row gap-2">
              <textarea
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Describe what you want to create (e.g. Build an online store with product catalog, live shopping cart, checkout modal, and dark mode)..."
                rows={2}
                className="flex-1 p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              />
              <button
                id="welcome-start-building-btn"
                onClick={handleStart}
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-indigo-600/30 active:scale-95 transition-all shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSubmitting ? 'Synthesizing...' : 'Synthesize & Build'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* 6-Step Pipeline Overview */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-white">Full 6-Step Creation Workflow</h2>
          <p className="text-xs text-slate-400">From prompt synthesis to live web hosting and app store distribution</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { step: 'Step 1', title: 'Welcome & Intent', desc: 'Define your vision, platform target, and architecture requirements.' },
            { step: 'Step 2', title: 'Secure Authentication', desc: 'Enterprise OAuth SSO with anti-tamper security signatures.' },
            { step: 'Step 3', title: 'Interactive Builder', desc: 'Live prompt engine with interactive preview and live code inspector.' },
            { step: 'Step 4', title: 'Branding & Video', desc: 'AI logo creation and automated promotional video showcase generation.' },
            { step: 'Step 5', title: '3D/4K Device Preview', desc: 'Interactive 3D viewport on iPhone 16, Pixel 9, iPad, and Ultra-wide desktop.' },
            { step: 'Step 6', title: 'Publishing & Deploy', desc: 'Live web hosting, Apple App Store & Google Play packages, and source code ZIP.' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5">
              <span className="text-[10px] font-bold font-mono text-indigo-400 uppercase">{item.step}</span>
              <h4 className="font-bold text-white text-sm">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={handleOpenStudio}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all cursor-pointer"
          >
            <span>Open Builder Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
