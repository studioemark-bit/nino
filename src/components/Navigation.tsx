import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { NavigationSection } from '../types';
import {
  Sparkles,
  PlusCircle,
  FolderKanban,
  Clock,
  Wallet,
  AlertCircle,
  Tag,
  ShoppingBag,
  Unplug,
  Mic,
  Home,
  ShieldCheck,
  Code2,
  Video,
  Layers,
  Rocket,
  Menu,
  X,
  ChevronRight,
  Zap,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

export const Navigation: React.FC = () => {
  const {
    activeSection,
    navigateWithSaveCheck,
    createNewProject,
    activeProject,
    depositAccount,
    appUpdates,
    recentChats,
    auth,
    autoSaveStatus,
    setIsConnectorDrawerOpen,
    isCalyListening,
    setIsCalyListening,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pendingUpdatesCount = appUpdates.filter((u) => u.status === 'pending').length;

  const handleNavClick = (section: NavigationSection) => {
    navigateWithSaveCheck(section);
    setMobileMenuOpen(false);
  };

  const handleNewChat = () => {
    createNewProject('New prompt workspace', 'hybrid');
    setMobileMenuOpen(false);
  };

  const workflowSteps = [
    { id: 'welcome', label: '1. Welcome', icon: Home, num: 1 },
    { id: 'auth', label: '2. Security & Auth', icon: ShieldCheck, num: 2 },
    { id: 'builder', label: '3. Interactive Builder', icon: Code2, num: 3 },
    { id: 'branding-video', label: '4. Logo & Video Gen', icon: Video, num: 4 },
    { id: 'preview-3d', label: '5. 3D & 4K Preview', icon: Layers, num: 5 },
    { id: 'publishing', label: '6. Publish & Deploy', icon: Rocket, num: 6 },
  ];

  const workspaceMenus = [
    { id: 'projects', label: 'Projects', icon: FolderKanban, badge: autoSaveStatus === 'saved' ? 'Auto-Saved' : autoSaveStatus === 'saving' ? 'Saving...' : 'Unsaved' },
    { id: 'recent-chats', label: 'Recent Chats (24h)', icon: Clock, count: recentChats.length },
    { id: 'deposit', label: 'Deposit & Payouts', icon: Wallet, highlight: `$${depositAccount.balance.toFixed(2)}` },
    { id: 'updates', label: 'App Updates & Store Alert', icon: AlertCircle, count: pendingUpdatesCount, alert: pendingUpdatesCount > 0 },
    { id: 'sell', label: 'Sell Apps & Transfer', icon: Tag },
    { id: 'buy', label: 'Buy & Marketplace', icon: ShoppingBag },
    { id: 'connectors', label: 'Connector & External APIs', icon: Unplug },
    { id: 'caly-assistant', label: 'Caly Voice Assistant', icon: Mic, activeBadge: isCalyListening ? 'Listening' : undefined },
  ];

  return (
    <>
      {/* Top Mobile/Tablet Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-md shadow-indigo-500/20 text-white font-extrabold text-sm">
            N
          </div>
          <div>
            <span className="font-extrabold text-white text-base tracking-tight">Nino</span>
            <span className="text-[10px] text-indigo-400 block font-medium -mt-1">by Vision Bots</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick New Chat Button */}
          <button
            id="mobile-new-chat-btn"
            onClick={handleNewChat}
            className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow-sm transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>

          {/* Hamburger toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Desktop Persistent Sidebar & Mobile Slide-out Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 border-r border-slate-800/80 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-indigo-500/25">
              N
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-extrabold text-white text-lg tracking-tight">Nino</h1>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono text-[10px] font-bold border border-indigo-500/30">
                  AI
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">by Vision Bots</p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action button: New Chat Section */}
        <div className="p-3.5 pb-2">
          <button
            id="nav-new-chat-btn"
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-900/30 active:scale-[0.98] transition-all group"
          >
            <PlusCircle className="w-4 h-4 text-indigo-200 group-hover:rotate-90 transition-transform duration-200" />
            <span>New Chat Workspace</span>
          </button>
        </div>

        {/* Scrollable Navigation Area */}
        <div className="flex-1 overflow-y-auto px-3.5 py-2 space-y-5 scrollbar-thin scrollbar-thumb-slate-800">
          {/* Active Project Quick Card */}
          {activeProject && (
            <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Active Project</span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    autoSaveStatus === 'saved'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : autoSaveStatus === 'saving'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      autoSaveStatus === 'saved'
                        ? 'bg-emerald-400'
                        : autoSaveStatus === 'saving'
                        ? 'bg-amber-400 animate-ping'
                        : 'bg-rose-400'
                    }`}
                  ></span>
                  {autoSaveStatus === 'saved' ? 'Auto-Saved' : autoSaveStatus === 'saving' ? 'Saving...' : 'Unsaved'}
                </span>
              </div>
              <p className="text-xs font-bold text-white truncate">{activeProject.title}</p>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <span className="capitalize px-1.5 py-0.5 bg-slate-800 rounded font-medium text-indigo-300">
                  {activeProject.platform}
                </span>
                <span>•</span>
                <span className="truncate">{activeProject.category}</span>
              </div>
            </div>
          )}

          {/* Creation Workflow Pipeline */}
          <div>
            <div className="px-2 pb-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Creation Workflow</span>
              <span className="text-[10px] text-indigo-400 font-semibold">6-Step Flow</span>
            </div>
            <div className="space-y-1">
              {workflowSteps.map((step) => {
                const Icon = step.icon;
                const isActive = activeSection === step.id;
                return (
                  <button
                    key={step.id}
                    id={`nav-step-${step.id}`}
                    onClick={() => handleNavClick(step.id as NavigationSection)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-900/30'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span className="truncate">{step.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Sections & Management */}
          <div>
            <div className="px-2 pb-1.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Management & Tools</span>
            </div>
            <div className="space-y-1">
              {workspaceMenus.map((menu) => {
                const Icon = menu.icon;
                const isActive = activeSection === menu.id;
                return (
                  <button
                    key={menu.id}
                    id={`nav-menu-${menu.id}`}
                    onClick={() => handleNavClick(menu.id as NavigationSection)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-900/30'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? 'text-white'
                            : menu.alert
                            ? 'text-amber-400 animate-pulse'
                            : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{menu.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {menu.highlight && (
                        <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold rounded-full">
                          {menu.highlight}
                        </span>
                      )}
                      {menu.count !== undefined && menu.count > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                            menu.alert
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {menu.count}
                        </span>
                      )}
                      {menu.activeBadge && (
                        <span className="px-2 py-0.5 bg-indigo-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold rounded-full animate-pulse">
                          {menu.activeBadge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer User Profile & Anti-Tamper Verification Badge */}
        <div className="p-3.5 border-t border-slate-800/80 bg-slate-950/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 truncate">
              <img
                src={auth.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt="User"
                className="w-8 h-8 rounded-full border border-indigo-500/40 object-cover shrink-0"
              />
              <div className="truncate">
                <p className="text-xs font-bold text-white truncate">{auth.user?.name || 'Creator'}</p>
                <p className="text-[10px] text-slate-400 truncate">{auth.user?.email || 'studio@visionbots.io'}</p>
              </div>
            </div>
            <button
              onClick={() => handleNavClick('auth')}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-semibold"
              title="Security & Provider Settings"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

          <div className="flex items-center justify-between text-[10px] bg-slate-900/90 px-2.5 py-1.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> TLS 1.3 Active
            </span>
            <span className="text-emerald-400 font-semibold font-mono">Anti-Tamper Verified</span>
          </div>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}
    </>
  );
};
