import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AppUpdateItem } from '../types';
import {
  AlertCircle,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Smartphone,
  ExternalLink,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const UpdatesView: React.FC = () => {
  const { appUpdates, deployAppUpdate, setActiveSection } = useApp();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleApplyUpdate = (update: AppUpdateItem) => {
    setUpdatingId(update.id);
    setTimeout(() => {
      deployAppUpdate(update.id);
      setUpdatingId(null);
      confetti({ particleCount: 70, spread: 60 });
    }, 1200);
  };

  const pendingCount = appUpdates.filter((u) => u.status === 'pending').length;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Banner */}
      <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-1">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              App Store Maintenance & Compliance
            </h1>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${
              pendingCount > 0
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            }`}
          >
            {pendingCount > 0 ? `${pendingCount} Compliance Updates Required` : 'All Apps Compliant'}
          </span>
        </div>
        <p className="text-xs text-slate-400">
          Automated update notifications to prevent apps from being delisted or rejected by Apple App Store and Google Play Store policies.
        </p>
      </div>

      {/* Update Items */}
      <div className="space-y-4">
        {appUpdates.map((update) => {
          const isPending = update.status === 'pending';
          const isCurrentUpdating = updatingId === update.id;

          return (
            <div
              key={update.id}
              className={`p-6 rounded-2xl border transition-all space-y-4 shadow-md ${
                isPending
                  ? 'bg-slate-900/90 border-amber-500/40 shadow-amber-950/20'
                  : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 mt-0.5 ${
                      update.severity === 'critical'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {isPending ? <ShieldAlert className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-sm sm:text-base">{update.title}</h3>
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                          update.severity === 'critical'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {update.severity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      Target App: <span className="text-indigo-300 font-semibold">{update.appName}</span> • Deadline:{' '}
                      <span className="text-white">{update.deadline}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isPending ? (
                    <button
                      id={`apply-update-${update.id}-btn`}
                      onClick={() => handleApplyUpdate(update)}
                      disabled={isCurrentUpdating}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                    >
                      {isCurrentUpdating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Re-Compiling & Deploying...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4" />
                          <span>1-Click Auto-Update</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold rounded-xl flex items-center gap-1.5 font-mono">
                      <CheckCircle2 className="w-4 h-4" /> Compliant & Deployed
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-4 rounded-xl border border-slate-800/80">
                {update.description}
              </p>

              {/* Recommended AI Prompt Patch */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2 truncate">
                  <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-slate-400">Automated Prompt Patch:</span>
                  <span className="text-indigo-200 font-mono truncate font-medium">"{update.suggestedPromptFix}"</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono shrink-0">Auto-Injected on Deploy</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
