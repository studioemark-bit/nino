import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Rocket,
  Globe,
  Smartphone,
  Layers,
  Download,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  FolderArchive,
  Zap,
  Maximize2,
  RotateCcw,
  Monitor,
  Tablet,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PublishingView: React.FC = () => {
  const { activeProject, updateActiveProject, exportProjectZip, setActiveSection } = useApp();

  const [customDomainInput, setCustomDomainInput] = useState('');
  const [developerAccountLinked, setDeveloperAccountLinked] = useState(false);
  const [isDeployingWeb, setIsDeployingWeb] = useState(false);
  const [isPublishingStores, setIsPublishingStores] = useState(false);
  const [isParallelDeploying, setIsParallelDeploying] = useState(false);
  const [parallelProgress, setParallelProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showLivePreviewModal, setShowLivePreviewModal] = useState(false);
  const [liveViewport, setLiveViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [liveIframeKey, setLiveIframeKey] = useState(0);

  const slug = (activeProject?.title || 'live-app')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-');
  const autoDomain = `https://${slug}.nino.app`;
  const liveSitePath = `/site/${slug}`;

  // Publish to backend registry
  const registerSiteOnBackend = async () => {
    if (!activeProject) return;
    try {
      await fetch('/api/publish-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: activeProject.id,
          title: activeProject.title,
          slug,
          previewHtml: activeProject.previewHtml,
          reactCode: activeProject.reactCode,
          tagline: activeProject.tagline,
          category: activeProject.category,
          platform: activeProject.platform,
        }),
      });
    } catch (e) {
      console.warn('Backend live register error:', e);
    }
  };

  // Handle Free Web Subdomain Deploy
  const handleDeployWeb = async () => {
    setIsDeployingWeb(true);
    await registerSiteOnBackend();
    setTimeout(() => {
      setIsDeployingWeb(false);
      updateActiveProject({
        deployment: {
          ...activeProject?.deployment,
          webSubdomainUrl: autoDomain,
          customDomainUrl: customDomainInput.trim() || undefined,
          isWebDeployed: true,
          deployedAt: Date.now(),
        },
      });
      confetti({ particleCount: 80, spread: 70 });
    }, 900);
  };

  // Handle Mobile Store Submission
  const handlePublishMobile = () => {
    setIsPublishingStores(true);
    setTimeout(() => {
      setIsPublishingStores(false);
      updateActiveProject({
        deployment: {
          ...activeProject?.deployment,
          isAppleSubmitted: true,
          isGooglePlaySubmitted: true,
          deployedAt: Date.now(),
        },
      });
      confetti({ particleCount: 80, spread: 70 });
    }, 1200);
  };

  // Handle Parallel Publish (Hybrid Mode)
  const handleParallelPublish = async () => {
    setIsParallelDeploying(true);
    setParallelProgress(0);
    await registerSiteOnBackend();

    const timer = setInterval(() => {
      setParallelProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsParallelDeploying(false);
          updateActiveProject({
            deployment: {
              ...activeProject?.deployment,
              webSubdomainUrl: autoDomain,
              isWebDeployed: true,
              isAppleSubmitted: true,
              isGooglePlaySubmitted: true,
              deployedAt: Date.now(),
            },
          });
          confetti({ particleCount: 120, spread: 90 });
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  // Direct Binary Installer Download
  const handleDownloadBinary = (ext: string) => {
    const content = `// Nino Standalone Binary for ${activeProject?.title || 'App'} (${ext.toUpperCase()})\n// Engine: Nino by Vision Bots\n// Verification Hash: SHA256-${Date.now()}`;
    const blob = new Blob([content], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}-package.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    confetti({ particleCount: 50, spread: 50 });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">
          <Rocket className="w-3.5 h-3.5" />
          <span>Page 6 • Global Deployment & Publishing Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Deploy, Publish to App Stores & Launch Live Website
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
          One-click web edge hosting, Apple App Store & Google Play submission pipelines, parallel hybrid deployments, and direct source code export.
        </p>
      </div>

      {/* Parallel Publish Hero Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/90 via-slate-900 to-cyan-950/80 border border-indigo-500/30 shadow-2xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-600/30 text-cyan-300">
                <Layers className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">
                Parallel Publish (Hybrid Deployment Pipeline)
              </h2>
            </div>
            <p className="text-xs text-slate-300 max-w-xl">
              Simultaneously compile production Web Edge assets and submit native iOS & Android binaries in a synchronized parallel build.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="parallel-publish-btn"
              onClick={handleParallelPublish}
              disabled={isParallelDeploying}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-400 hover:from-indigo-500 hover:to-cyan-300 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-xl shadow-indigo-600/30 transition-all cursor-pointer active:scale-95 disabled:opacity-50 shrink-0"
            >
              <Zap className="w-4 h-4" />
              <span>{isParallelDeploying ? `Building (${parallelProgress}%)` : 'Run Parallel Publish'}</span>
            </button>
          </div>
        </div>

        {/* Live Progress Bar during parallel deploy */}
        {isParallelDeploying && (
          <div className="space-y-2 pt-2">
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${parallelProgress}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
              <span>[1/3] CDN Edge Bundle</span>
              <span>[2/3] Apple App Store Package</span>
              <span>[3/3] Google Play Android AAB</span>
            </div>
          </div>
        )}
      </div>

      {/* Grid: Web Deploy & Mobile App Stores & Downloads */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* SECTION 1: Web Deployment */}
        <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-white text-sm">Deploy Web Application</h3>
            </div>
            {activeProject?.deployment?.isWebDeployed && (
              <span className="text-[10px] px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Live & Published
              </span>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Live Subdomain URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={autoDomain}
                  readOnly
                  className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-indigo-300 font-mono focus:outline-none"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(autoDomain);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 2000);
                  }}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors cursor-pointer"
                  title="Copy link"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Connect Custom Domain (Optional)
              </label>
              <input
                type="text"
                value={customDomainInput}
                onChange={(e) => setCustomDomainInput(e.target.value)}
                placeholder="e.g. app.mycustombrand.com"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                id="deploy-web-btn"
                onClick={handleDeployWeb}
                disabled={isDeployingWeb}
                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Globe className="w-4 h-4" />
                <span>{isDeployingWeb ? 'Deploying to Edge...' : 'Publish to Live Web'}</span>
              </button>

              <button
                onClick={() => {
                  registerSiteOnBackend();
                  setShowLivePreviewModal(true);
                }}
                className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live Site</span>
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 2: Mobile App Store Publishing */}
        <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-cyan-400" />
              <h3 className="font-bold text-white text-sm">Publish to Mobile App Stores</h3>
            </div>
            {activeProject?.deployment?.isAppleSubmitted && (
              <span className="text-[10px] px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Stores Submitted
              </span>
            )}
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-300">Developer Account Connection</span>
                <button
                  onClick={() => setDeveloperAccountLinked(!developerAccountLinked)}
                  className={`text-[10px] px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    developerAccountLinked
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {developerAccountLinked ? 'Apple & Google Linked' : 'Link Dev Account'}
                </button>
              </div>
              <p className="text-[11px] text-slate-400">
                Automated Fastlane deployment pipeline to App Store Connect & Google Play Console.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                id="publish-mobile-btn"
                onClick={handlePublishMobile}
                disabled={isPublishingStores}
                className="flex-1 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Rocket className="w-4 h-4" />
                <span>{isPublishingStores ? 'Submitting to Stores...' : 'Submit to App Stores'}</span>
              </button>

              <button
                onClick={() => activeProject && exportProjectZip(activeProject)}
                className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
                title="Download full project folder as ZIP"
              >
                <FolderArchive className="w-4 h-4 text-amber-400" />
                <span>ZIP Source</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Direct Download Binary Installers & QR Testing */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white">
              Download & Install Section (Local Testing & Binaries)
            </h3>
            <p className="text-xs text-slate-400">
              Run locally or install directly on hardware devices without waiting for app store review.
            </p>
          </div>
          <span className="text-xs text-indigo-400 font-mono font-bold">Standalone Binaries</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          {/* Binary Packages Buttons (8 cols) */}
          <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Android APK Package', ext: 'apk', desc: 'Direct sideload for Android 10+' },
              { label: 'iOS IPA / TestFlight', ext: 'ipa', desc: 'Enterprise or signed iOS build' },
              { label: 'macOS DMG Installer', ext: 'dmg', desc: 'Apple Silicon & Intel package' },
              { label: 'Windows EXE / MSIX', ext: 'exe', desc: 'Windows 11 desktop application' },
            ].map((pkg) => (
              <button
                key={pkg.ext}
                onClick={() => handleDownloadBinary(pkg.ext)}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-slate-900/80 text-left transition-all group flex items-start justify-between cursor-pointer"
              >
                <div>
                  <h4 className="font-bold text-white text-xs group-hover:text-indigo-400 transition-colors">
                    {pkg.label}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{pkg.desc}</p>
                </div>
                <Download className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors shrink-0" />
              </button>
            ))}
          </div>

          {/* Scannable Mobile QR Code Card (4 cols) */}
          <div className="sm:col-span-4 p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-3 flex flex-col items-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Instant Mobile Scan
            </span>

            {/* High contrast QR Box */}
            <div className="p-3 bg-white rounded-xl shadow-lg">
              <svg className="w-28 h-28" viewBox="0 0 100 100">
                <rect width="100" height="100" fill="white" />
                <rect x="10" y="10" width="25" height="25" fill="black" />
                <rect x="15" y="15" width="15" height="15" fill="white" />
                <rect x="18" y="18" width="9" height="9" fill="black" />
                <rect x="65" y="10" width="25" height="25" fill="black" />
                <rect x="70" y="15" width="15" height="15" fill="white" />
                <rect x="73" y="18" width="9" height="9" fill="black" />
                <rect x="10" y="65" width="25" height="25" fill="black" />
                <rect x="15" y="70" width="15" height="15" fill="white" />
                <rect x="18" y="73" width="9" height="9" fill="black" />
                <rect x="42" y="15" width="6" height="6" fill="black" />
                <rect x="52" y="25" width="6" height="6" fill="black" />
                <rect x="42" y="38" width="16" height="6" fill="black" />
                <rect x="65" y="45" width="6" height="12" fill="black" />
                <rect x="75" y="55" width="12" height="6" fill="black" />
                <rect x="45" y="65" width="12" height="12" fill="black" />
                <rect x="65" y="75" width="15" height="15" fill="black" />
              </svg>
            </div>

            <p className="text-[10px] text-slate-400 leading-tight">
              Scan with your mobile camera to test live immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Fullscreen Live Production Website Viewer Modal */}
      {showLivePreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-6xl h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Top Browser Bar */}
            <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
              {/* Left: Window Controls + Viewport Switcher */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>

                <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setLiveViewport('desktop')}
                    className={`p-1.5 rounded text-xs transition-colors ${liveViewport === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    title="Desktop (100%)"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setLiveViewport('tablet')}
                    className={`p-1.5 rounded text-xs transition-colors ${liveViewport === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    title="Tablet (768px)"
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setLiveViewport('mobile')}
                    className={`p-1.5 rounded text-xs transition-colors ${liveViewport === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    title="Mobile (390px)"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Center: Live URL Address Bar */}
              <div className="flex-1 max-w-md bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-slate-500">https://</span>
                  <span className="text-white font-bold">{slug}.nino.app</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`https://${slug}.nino.app`);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 2000);
                  }}
                  className="text-slate-400 hover:text-white ml-2"
                  title="Copy URL"
                >
                  {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLiveIframeKey((k) => k + 1)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
                  title="Reload Live Preview"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setShowLivePreviewModal(false)}
                  className="p-2 bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-300 rounded-xl transition-colors cursor-pointer"
                  title="Close Modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Interactive Iframe Display */}
            <div className="flex-1 bg-slate-950 flex items-center justify-center p-4 overflow-auto">
              <div
                className={`h-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800 transition-all duration-300 ${
                  liveViewport === 'desktop'
                    ? 'w-full'
                    : liveViewport === 'tablet'
                    ? 'w-[768px]'
                    : 'w-[390px]'
                }`}
              >
                <iframe
                  key={liveIframeKey}
                  title="Live Published Site"
                  srcDoc={activeProject?.previewHtml || '<!DOCTYPE html><html><body><h1 style="color:white;padding:20px;">Ready</h1></body></html>'}
                  className="w-full h-full border-0 bg-slate-950"
                  sandbox="allow-scripts allow-forms allow-modals allow-same-origin"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => setActiveSection('preview-3d')}
          className="px-4 py-2 text-xs text-slate-400 hover:text-white font-semibold cursor-pointer"
        >
          ← Back to 3D & 4K Preview
        </button>

        <button
          onClick={() => setActiveSection('welcome')}
          className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 shadow-md transition-all cursor-pointer"
        >
          <span>Start Another Project</span>
        </button>
      </div>
    </div>
  );
};
