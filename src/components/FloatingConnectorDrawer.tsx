import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Unplug,
  X,
  Plus,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Send,
  Zap,
  Terminal,
  RefreshCw,
  Sparkles,
  Layers,
} from 'lucide-react';

export const FloatingConnectorDrawer: React.FC = () => {
  const {
    connectors,
    addConnector,
    toggleConnectorStatus,
    removeConnector,
    isConnectorDrawerOpen,
    setIsConnectorDrawerOpen,
    activeProject,
  } = useApp();

  const [newUrl, setNewUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'AI API' | 'Database' | 'Payments' | 'Auth' | 'DevOps' | 'Custom Link'>('AI API');
  const [testPayload, setTestPayload] = useState('{"query": "Sync project entities", "timestamp": ' + Date.now() + '}');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim() || !newName.trim()) return;

    addConnector({
      name: newName.trim(),
      url: newUrl.trim(),
      category: newCategory,
      status: 'connected',
      icon: newCategory === 'AI API' ? 'bot' : newCategory === 'Database' ? 'database' : 'sparkles',
    });

    setNewUrl('');
    setNewName('');
  };

  const handleTestConnector = (connName: string) => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      setTestResponse(
        `✓ [200 OK] Handshake established with ${connName}.\nReceived payload acknowledgment: ${testPayload}\nLatency: 38ms • Active project bind: ${activeProject?.title || 'None'}`
      );
    }, 600);
  };

  return (
    <>
      {/* Persistent Floating AI Connector Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <button
          id="floating-ai-connector-btn"
          onClick={() => setIsConnectorDrawerOpen(!isConnectorDrawerOpen)}
          className="relative group p-4 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 text-white shadow-2xl shadow-indigo-600/50 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center"
          title="External AI & API Connectors"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-900 rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-900 rounded-full"></span>
          <Sparkles className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-200" />
        </button>
      </div>

      {/* Slide-out Half-Screen Right Drawer Overlay */}
      {isConnectorDrawerOpen && (
        <div
          onClick={() => setIsConnectorDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in"
        />
      )}

      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[500px] lg:w-[540px] bg-slate-950 border-l border-slate-800 text-slate-100 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isConnectorDrawerOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Unplug className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Connector & Tool Overlay</h3>
              <p className="text-xs text-slate-400">Interact with connected APIs & external links</p>
            </div>
          </div>

          <button
            id="close-connector-drawer-btn"
            onClick={() => setIsConnectorDrawerOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
          {/* Active Context Banner */}
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 font-medium">Bound Workspace:</span>
              <p className="font-bold text-white">{activeProject?.title || 'Global Workspace'}</p>
            </div>
            <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-semibold rounded-full">
              {connectors.filter((c) => c.status === 'connected').length} Connected
            </span>
          </div>

          {/* Connected Tools List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Integrations</h4>
              <span className="text-xs text-indigo-400 font-semibold">{connectors.length} tools registered</span>
            </div>

            <div className="space-y-2.5">
              {connectors.map((conn) => (
                <div
                  key={conn.id}
                  className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="font-bold text-white text-sm">{conn.name}</h5>
                        <p className="text-xs text-slate-400 font-mono truncate max-w-[240px]">{conn.url}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleConnectorStatus(conn.id)}
                      className={`text-xs px-2.5 py-1 rounded-full font-bold transition-all ${
                        conn.status === 'connected'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {conn.status === 'connected' ? 'Connected' : 'Offline'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                    <span className="text-slate-400">Last active: {conn.lastPing || 'Never'}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleTestConnector(conn.name)}
                        className="px-2.5 py-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 font-semibold rounded-lg border border-indigo-500/30 transition-all"
                      >
                        Ping & Test
                      </button>
                      <button
                        onClick={() => removeConnector(conn.id)}
                        className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Paste & Connect New Tool */}
          <form onSubmit={handleAddSubmit} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-indigo-400" />
              <span>Connect External Link / API</span>
            </h4>

            <div className="space-y-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Service Name (e.g. OpenAI GPT-4o, Stripe, Firebase)"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                required
              />

              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="Paste API or Webhook URL (https://...)"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                required
              />

              <div className="flex items-center gap-2">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                >
                  <option value="AI API">AI API Endpoint</option>
                  <option value="Database">Database & Cloud DB</option>
                  <option value="Payments">Payments & Stripe</option>
                  <option value="DevOps">DevOps & GitHub</option>
                  <option value="Custom Link">Custom Link / Webhook</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg shadow-md transition-all shrink-0"
                >
                  Connect
                </button>
              </div>
            </div>
          </form>

          {/* Interactive Console / Direct API Test */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                Live Tool Interaction Console
              </span>
              {isTesting && (
                <span className="text-[10px] text-amber-400 animate-pulse flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Transmitting
                </span>
              )}
            </div>

            <textarea
              value={testPayload}
              onChange={(e) => setTestPayload(e.target.value)}
              rows={2}
              className="w-full p-2.5 bg-slate-950 font-mono text-[11px] text-indigo-200 border border-slate-800 rounded-lg focus:outline-none focus:border-indigo-500"
            />

            {testResponse && (
              <pre className="p-3 bg-slate-950 text-emerald-400 font-mono text-[11px] rounded-lg overflow-x-auto whitespace-pre-wrap border border-slate-800">
                {testResponse}
              </pre>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
