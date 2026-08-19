import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Tag,
  Mail,
  DollarSign,
  Send,
  ShoppingBag,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SellView: React.FC = () => {
  const { activeProject, projects, sellDirectToEmail, listProjectInMarketplace } = useApp();

  const [selectedProjectId, setSelectedProjectId] = useState(activeProject?.id || projects[0]?.id || '');
  const [sellMode, setSellMode] = useState<'direct' | 'marketplace'>('direct');

  // Direct email transfer state
  const [recipientEmail, setRecipientEmail] = useState('');
  const [directPrice, setDirectPrice] = useState('350.00');
  const [isDirectSubmitting, setIsDirectSubmitting] = useState(false);
  const [directSuccess, setDirectSuccess] = useState<string | null>(null);

  // Marketplace listing state
  const [marketPrice, setMarketPrice] = useState('249.00');
  const [marketCategory, setMarketCategory] = useState('Productivity & SaaS');
  const [isMarketSubmitting, setIsMarketSubmitting] = useState(false);
  const [marketSuccess, setMarketSuccess] = useState<string | null>(null);

  const currentSelectedProject = projects.find((p) => p.id === selectedProjectId) || activeProject;

  const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientEmail.trim() || !selectedProjectId) return;
    const price = parseFloat(directPrice) || 0;

    setIsDirectSubmitting(true);
    setTimeout(() => {
      sellDirectToEmail(selectedProjectId, recipientEmail.trim(), price);
      setIsDirectSubmitting(false);
      setDirectSuccess(`Ownership for "${currentSelectedProject?.title}" transferred to ${recipientEmail}. Direct deposit of $${price.toFixed(2)} credited to your balance.`);
      confetti({ particleCount: 90, spread: 70 });
      setTimeout(() => setDirectSuccess(null), 6000);
    }, 1000);
  };

  const handleMarketplaceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) return;
    const price = parseFloat(marketPrice) || 0;

    setIsMarketSubmitting(true);
    setTimeout(() => {
      listProjectInMarketplace(selectedProjectId, price, marketCategory);
      setIsMarketSubmitting(false);
      setMarketSuccess(`"${currentSelectedProject?.title}" published to public Nino marketplace for $${price.toFixed(2)}!`);
      confetti({ particleCount: 80, spread: 60 });
      setTimeout(() => setMarketSuccess(null), 6000);
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
            <Tag className="w-5 h-5" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Sell & Monetize Applications</h1>
        </div>
        <p className="text-xs text-slate-400">
          Sell apps directly to a client's email address with instant deposit, or advertise on the public marketplace.
        </p>
      </div>

      {/* Select App to Monetize */}
      <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
          1. Select Project to Sell / Transfer
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setSelectedProjectId(proj.id)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                selectedProjectId === proj.id
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <p className="font-bold text-xs text-white truncate">{proj.title}</p>
              <p className="text-[10px] text-slate-400 capitalize">{proj.platform} • {proj.category}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex p-1 bg-slate-900 rounded-2xl border border-slate-800 text-xs font-bold">
        <button
          onClick={() => setSellMode('direct')}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
            sellMode === 'direct' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Sell Directly to Recipient Email (Direct Deposit)</span>
        </button>
        <button
          onClick={() => setSellMode('marketplace')}
          className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
            sellMode === 'marketplace' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Advertise on Public Marketplace Store</span>
        </button>
      </div>

      {/* Tab 1: Direct Sale to Email */}
      {sellMode === 'direct' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base">Direct Client Transfer & Payout</h3>
            <p className="text-xs text-slate-400">
              Input the buyer's email address. Once confirmed, full source code and ownership rights transfer instantly, and the purchase amount is deposited directly to your balance.
            </p>
          </div>

          {directSuccess && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{directSuccess}</span>
            </div>
          )}

          <form onSubmit={handleDirectSubmit} className="space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Buyer / Recipient Email Address
              </label>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="client@cliententerprise.com"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Agreed Sale Price (USD)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  step="1.00"
                  value={directPrice}
                  onChange={(e) => setDirectPrice(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-bold text-white font-mono focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-400">
              <div className="flex items-center justify-between text-white font-semibold">
                <span>Sale Proceeds (100% to Creator)</span>
                <span className="text-emerald-400 font-mono font-bold">${parseFloat(directPrice || '0').toFixed(2)}</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Anti-tamper cryptographic handshake will lock this app's API keys and re-issue a clean cryptographic token to the recipient upon transfer.
              </p>
            </div>

            <button
              type="submit"
              disabled={isDirectSubmitting}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-900/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isDirectSubmitting ? 'Transferring Ownership...' : 'Transfer App & Receive Direct Deposit'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Tab 2: Public Marketplace Listing */}
      {sellMode === 'marketplace' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base">Public Marketplace & Advertising</h3>
            <p className="text-xs text-slate-400">
              Publish your app to the global Nino store for thousands of founders and creators to purchase with 1-click.
            </p>
          </div>

          {marketSuccess && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{marketSuccess}</span>
            </div>
          )}

          <form onSubmit={handleMarketplaceSubmit} className="space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Marketplace Listing Price (USD)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  step="1.00"
                  value={marketPrice}
                  onChange={(e) => setMarketPrice(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-bold text-white font-mono focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Marketplace Category</label>
              <select
                value={marketCategory}
                onChange={(e) => setMarketCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Productivity & SaaS">Productivity & SaaS</option>
                <option value="Health & Fitness">Health & Fitness</option>
                <option value="Fintech & Web3">Fintech & Web3</option>
                <option value="E-Commerce & Retail">E-Commerce & Retail</option>
                <option value="AI Tools & Utility">AI Tools & Utility</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isMarketSubmitting}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{isMarketSubmitting ? 'Publishing Listing...' : 'Publish to Nino Marketplace'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
