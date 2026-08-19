import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PlatformType } from '../types';
import {
  Send,
  Sparkles,
  Smartphone,
  Tablet,
  Monitor,
  Code2,
  Eye,
  RefreshCw,
  ArrowRight,
  Layers,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
  RotateCcw,
  Maximize2,
  Sliders,
  Palette,
  ExternalLink,
} from 'lucide-react';

export const BuilderView: React.FC = () => {
  const {
    activeProject,
    updateActiveProject,
    generateAppFromPrompt,
    iterateProjectPrompt,
    isGeneratingApp,
    setActiveSection,
    goToNextWorkflowStep,
  } = useApp();

  const [promptInput, setPromptInput] = useState('');
  const [viewportMode, setViewportMode] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');
  const [viewTab, setViewTab] = useState<'preview' | 'code' | 'screens'>('preview');
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedScreen, setSelectedScreen] = useState('Home');
  const [activeCodeTab, setActiveCodeTab] = useState<'html' | 'react'>('html');

  // If activeProject is null, provide default fallback
  const project = activeProject || {
    id: 'proj_default',
    title: 'New Project',
    tagline: 'Ready for prompts',
    description: 'Enter your idea below to generate',
    category: 'Productivity',
    platform: 'hybrid' as PlatformType,
    prompt: '',
    promptHistory: [],
    theme: {
      primary: '#4F46E5',
      accent: '#06B6D4',
      background: '#0F172A',
      text: '#F8FAFC',
      fontFamily: 'Plus Jakarta Sans',
    },
    features: ['Responsive UI', 'Interactive state', 'Ready for deploy'],
    screens: [
      { name: 'Home', icon: 'home', description: 'Main view' },
      { name: 'Explore', icon: 'compass', description: 'Catalog view' },
    ],
    previewHtml: '<!DOCTYPE html><html><body class="p-8 bg-slate-900 text-white"><h1 class="text-xl font-bold">Waiting for prompt...</h1></body></html>',
    reactCode: '// React code',
    branding: {},
    deployment: { version: '1.0.0' },
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  const handlePromptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim() || isGeneratingApp) return;
    const p = promptInput.trim();
    setPromptInput('');

    if (project.promptHistory?.length > 0) {
      await iterateProjectPrompt(p);
    } else {
      await generateAppFromPrompt(p, project.platform);
    }
  };

  const handleCopyCode = () => {
    const code = activeCodeTab === 'html' ? project.previewHtml : project.reactCode;
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-16">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-indigo-600/30">
            {project.title.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-white text-base sm:text-lg tracking-tight">
                {project.title}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {project.platform}
              </span>
              <span className="text-xs text-slate-400">• {project.category}</span>
            </div>
            <p className="text-xs text-slate-400 truncate max-w-md">{project.tagline || project.description}</p>
          </div>
        </div>

        {/* Viewport & View Mode Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          {/* View Tab (Preview vs Code vs Screens) */}
          <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setViewTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewTab === 'preview' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Live UI</span>
            </button>
            <button
              onClick={() => setViewTab('code')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewTab === 'code' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Code</span>
            </button>
            <button
              onClick={() => setViewTab('screens')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewTab === 'screens' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Screens</span>
            </button>
          </div>

          {/* Viewport Switcher */}
          {viewTab === 'preview' && (
            <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800">
              <button
                onClick={() => setViewportMode('mobile')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewportMode === 'mobile' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Mobile Viewport (390px)"
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewportMode('tablet')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewportMode === 'tablet' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Tablet Viewport (768px)"
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewportMode('desktop')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewportMode === 'desktop' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Full Desktop Viewport"
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Builder Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Prompt Engine & AI Iteration Chat */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col h-[560px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <h3 className="font-bold text-white text-xs uppercase tracking-wider">
                  Nino Prompt Engine
                </h3>
              </div>
              {isGeneratingApp && (
                <span className="text-[10px] text-amber-400 animate-pulse flex items-center gap-1 font-semibold">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Synthesizing
                </span>
              )}
            </div>

            {/* Prompt History List */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-800 text-xs">
              {project.promptHistory && project.promptHistory.length > 0 ? (
                project.promptHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl ${
                      item.role === 'user'
                        ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/30 ml-3'
                        : 'bg-slate-950 text-slate-300 border border-slate-800 mr-3'
                    }`}
                  >
                    <span className="text-[9px] uppercase font-mono font-bold text-slate-400 block mb-1">
                      {item.role === 'user' ? 'You' : 'Nino AI'}
                    </span>
                    <p className="leading-relaxed whitespace-pre-wrap">{item.content}</p>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-4 text-slate-500 space-y-2">
                  <Sparkles className="w-8 h-8 text-indigo-500/40" />
                  <p className="text-xs">
                    Enter prompts below to customize features, layout, styling, and database hooks in real-time.
                  </p>
                </div>
              )}
            </div>

            {/* Prompt Input Form */}
            <form onSubmit={handlePromptSubmit} className="pt-3 border-t border-slate-800 space-y-2">
              <div className="relative">
                <textarea
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder={
                    isGeneratingApp
                      ? 'Nino is building code...'
                      : 'Describe feature update or refinement (e.g. Add dark neon theme and live telemetry chart)...'
                  }
                  disabled={isGeneratingApp}
                  rows={3}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none disabled:opacity-50"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400">
                  {project.promptHistory?.length || 0} iterations applied
                </span>
                <button
                  type="submit"
                  disabled={isGeneratingApp || !promptInput.trim()}
                  className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isGeneratingApp ? 'Generating...' : 'Run Prompt'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick Modifier Badges */}
          <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quick Prompt Enhancements
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Add Dark Neumorphism theme',
                'Include Live Search & Filter bar',
                'Add Stripe Checkout simulator',
                'Add interactive QR code modal',
                'Enhance with glassmorphic cards',
              ].map((enhancement, i) => (
                <button
                  key={i}
                  onClick={() => iterateProjectPrompt(enhancement)}
                  disabled={isGeneratingApp}
                  className="px-2.5 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-medium rounded-lg transition-colors text-left"
                >
                  + {enhancement}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live UI Preview / Code Inspector / Screen Switcher */}
        <div className="lg:col-span-8 space-y-4">
          {viewTab === 'preview' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col items-center min-h-[560px]">
              {/* Top Viewport Indicator */}
              <div className="w-full flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <span className="font-mono text-slate-300 font-bold text-xs">
                    Live UI Preview ({viewportMode.toUpperCase()})
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">
                  Fully interactive click & touch sandbox
                </span>
              </div>

              {/* Viewport Frame */}
              <div
                className={`transition-all duration-300 overflow-hidden bg-slate-950 rounded-2xl border-4 border-slate-800 shadow-2xl ${
                  viewportMode === 'mobile'
                    ? 'w-full max-w-[390px] h-[680px]'
                    : viewportMode === 'tablet'
                    ? 'w-full max-w-[640px] h-[680px]'
                    : 'w-full h-[680px]'
                }`}
              >
                <iframe
                  title="App Live Preview"
                  srcDoc={project.previewHtml}
                  className="w-full h-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
                />
              </div>
            </div>
          )}

          {viewTab === 'code' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 min-h-[560px] flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveCodeTab('html')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeCodeTab === 'html' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    HTML / Tailwind Preview
                  </button>
                  <button
                    onClick={() => setActiveCodeTab('react')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeCodeTab === 'react' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    React TSX Source
                  </button>
                </div>

                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-all"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              <div className="flex-1 bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-xs text-indigo-300 overflow-auto max-h-[500px] whitespace-pre">
                {activeCodeTab === 'html' ? project.previewHtml : project.reactCode}
              </div>
            </div>
          )}

          {viewTab === 'screens' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 min-h-[560px]">
              <div>
                <h3 className="font-bold text-white text-sm">Application Screens & Views</h3>
                <p className="text-xs text-slate-400">Generated views configured for {project.title}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(project.screens || []).map((screen, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedScreen(screen.name)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      selectedScreen === screen.name
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-sm">{screen.name}</h4>
                      <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded text-indigo-300 font-mono">
                        View 0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{screen.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Footer Next */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => setActiveSection('auth')}
          className="px-4 py-2 text-xs text-slate-400 hover:text-white font-semibold"
        >
          ← Back to Security & Auth
        </button>

        <button
          id="builder-next-branding-btn"
          onClick={() => setActiveSection('branding-video')}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-900/40 transition-all cursor-pointer"
        >
          <span>Next: Branding & Intro Video Generator</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
