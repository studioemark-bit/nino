import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MarketplaceListing } from '../types';
import {
  ShoppingBag,
  Search,
  Star,
  Download,
  Eye,
  CheckCircle2,
  Filter,
  DollarSign,
  Layers,
  X,
  ExternalLink,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const BuyView: React.FC = () => {
  const { marketplaceListings, buyMarketplaceListing, setActiveSection } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [previewListing, setPreviewListing] = useState<MarketplaceListing | null>(null);
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [boughtSuccess, setBoughtSuccess] = useState<string | null>(null);

  const categories = ['All', 'Health & Fitness', 'Fintech', 'E-Commerce', 'Productivity & SaaS', 'AI Tools'];

  const filtered = marketplaceListings.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.author.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const handleBuy = (item: MarketplaceListing) => {
    setBuyingId(item.id);
    setTimeout(() => {
      buyMarketplaceListing(item.id);
      setBuyingId(null);
      setBoughtSuccess(`Purchased "${item.title}" successfully! Full source code cloned to your Projects.`);
      confetti({ particleCount: 90, spread: 80 });
      setTimeout(() => setBoughtSuccess(null), 5000);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-slate-800 rounded-3xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              Nino App & Website Marketplace
            </h1>
          </div>
          <p className="text-xs text-slate-400">
            Browse verified production-ready applications built by global founders with instant full source code ownership.
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-cyan-300 px-3 py-1.5 bg-slate-950/80 rounded-xl border border-slate-800 shrink-0">
          {marketplaceListings.length} Apps Listed
        </span>
      </div>

      {boughtSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-2xl flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span className="font-semibold">{boughtSuccess}</span>
          </div>
          <button
            onClick={() => setActiveSection('projects')}
            className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-bold rounded-lg hover:bg-emerald-400 transition-colors"
          >
            View in Projects →
          </button>
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search marketplace by app name or author..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCat === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Marketplace Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between overflow-hidden shadow-lg group"
          >
            {/* Top Thumbnail Image / Graphic */}
            <div className="relative h-44 bg-slate-950 overflow-hidden">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-black/60 backdrop-blur-md text-cyan-300 border border-white/10">
                  {item.platform}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-md text-slate-300 border border-white/10">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-slate-900/90 backdrop-blur-md text-emerald-400 font-mono font-extrabold text-sm border border-slate-800 shadow-md">
                ${item.price.toFixed(2)}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-base group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {(item.features || []).slice(0, 3).map((feat, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 bg-slate-950 text-slate-300 rounded border border-slate-800"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>By {item.author}</span>
                  <span>{item.downloadsCount} Sales</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewListing(item)}
                    className="px-3 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Demo</span>
                  </button>

                  <button
                    id={`buy-app-${item.id}-btn`}
                    onClick={() => handleBuy(item)}
                    disabled={buyingId === item.id}
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{buyingId === item.id ? 'Purchasing...' : `Buy ($${item.price.toFixed(2)})`}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Demo Modal */}
      {previewListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[680px]">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-white text-sm">{previewListing.title} - Live Interactive Sandbox</h3>
                <span className="text-xs text-emerald-400 font-mono font-bold">${previewListing.price.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleBuy(previewListing)}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm"
                >
                  Buy This App
                </button>
                <button
                  onClick={() => setPreviewListing(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-white">
              <iframe
                title="Live Marketplace Demo"
                srcDoc={previewListing.previewHtml}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
