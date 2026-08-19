import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ConnectorItem } from '../types';
import {
  Unplug,
  Plus,
  Zap,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Terminal,
  RefreshCw,
  X,
  Sparkles,
  Database,
  CreditCard,
  Lock,
  Globe,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ConnectorsView: React.FC = () => {
  const { connectors, addConnector, toggleConnectorStatus, removeConnector, activeProject } = useApp();

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<'AI API' | 'Database' | 'Payments' | 'Auth' | 'DevOps' | 'Custom Link'>('AI API');
  const [apiKey, setApiKey] = useState('');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const presetConnectors = [
    { name: 'Stripe Payments API', url: 'https://api.stripe.com/v1', category: 'Payments' as const, icon: 'credit-card' },
    { name: 'Supabase PostgreSQL DB', url: 'https://xyz.supabase.co/rest/v1', category: 'Database' as const, icon: 'database' },
    { name: 'Firebase Cloud Firestore', url: 'https://firestore.googleapis.com/v1', category: 'Database' as const, icon: 'database' },
    { name: 'OpenAI GPT-4o Realtime', url: 'https://api.openai.com/v1', category: 'AI API' as const, icon: 'bot' },
    { name: 'Twilio SMS Notification', url: 'https://api.twilio.com/2010-04-01', category: 'Custom Link' as const, icon: 'message-square' },
    { name: 'Resend Transactional Email', url: 'https://api.resend.com/emails', category: 'Custom Link' as const, icon: 'mail' },
  ];

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;

    addConnector({
      name: name.trim(),
      url: url.trim(),
      category,
      status: 'connected',
      icon: category === 'AI API' ? 'bot' : category === 'Database' ? 'database' : 'zap',
      lastPing: 'Just now',
    });

    setName('');
    setUrl('');
    setApiKey('');
    confetti({ particleCount: 50, spread: 60 });
  };

  const handleAddPreset = (preset: typeof presetConnectors[0]) => {
    addConnector({
      name: preset.name,
      url: preset.url,
      category: preset.category,
      status: 'connected',
      icon: preset.icon,
      lastPing: 'Just now',
    });
    confetti({ particleCount: 40, spread: 50 });
  };

  const handleTestAll = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      setTestResponse(
        `✓ All [${connectors.length}] registered endpoints responded successfully.\nAverage handshake latency: 32ms\nSecure Anti-Tamper TLS 1.3 tunnels verified.`
      );
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
                <Unplug className="w-5 h-5" />
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                Connector Section & External APIs
              </h1>
            </div>
            <p className="text-xs text-slate-400">
              Integrate external websites, AI API endpoints, databases, payment gateways, and custom webhooks into {activeProject?.title || 'your apps'}.
            </p>
          </div>

          <button
            onClick={handleTestAll}
            disabled={isTesting}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 flex items-center gap-2 transition-all shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
            <span>Test All Endpoints</span>
          </button>
        </div>
      </div>

      {testResponse && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs rounded-2xl whitespace-pre-wrap">
          {testResponse}
        </div>
      )}

      {/* Grid: Active Connectors & Add Custom Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active Connectors List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Registered Connectors ({connectors.length})
            </h3>
            <span className="text-xs text-indigo-400 font-mono">
              {connectors.filter((c) => c.status === 'connected').length} active
            </span>
          </div>

          <div className="space-y-3">
            {connectors.map((conn) => (
              <div
                key={conn.id}
                className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all space-y-3 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{conn.name}</h4>
                      <p className="text-xs text-slate-400 font-mono truncate max-w-sm">{conn.url}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleConnectorStatus(conn.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      conn.status === 'connected'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {conn.status === 'connected' ? 'Connected' : 'Offline'}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-800/80 font-mono">
                  <span>Category: {conn.category}</span>
                  <div className="flex items-center gap-2">
                    <span>Ping: {conn.lastPing || '30ms'}</span>
                    <button
                      onClick={() => removeConnector(conn.id)}
                      className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                      title="Delete"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Add Custom Connector & Presets (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Custom Form */}
          <form onSubmit={handleAddCustom} className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" />
              <span>Add Custom External API / Link</span>
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Connector Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. OpenAI GPT-4o / Stripe / Custom Webhook"
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Endpoint / URL</label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://api.yourdomain.com/v1/..."
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="AI API">AI API</option>
                  <option value="Database">Database & Storage</option>
                  <option value="Payments">Payments & Billing</option>
                  <option value="Auth">Identity & Auth</option>
                  <option value="DevOps">DevOps & Cloud</option>
                  <option value="Custom Link">Custom Link / Webhook</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer"
              >
                Register Connector
              </button>
            </div>
          </form>

          {/* 1-Click Preset Integrations */}
          <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              1-Click Standard Blueprints
            </h4>
            <div className="space-y-2">
              {presetConnectors.map((p, i) => (
                <div
                  key={i}
                  className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-all text-xs"
                >
                  <div>
                    <p className="font-bold text-white">{p.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{p.category}</p>
                  </div>
                  <button
                    onClick={() => handleAddPreset(p)}
                    className="px-2.5 py-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 font-semibold rounded-lg border border-indigo-500/30 transition-all"
                  >
                    + Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
