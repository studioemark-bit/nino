import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Radio,
  Send,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CalySettingsView: React.FC = () => {
  const {
    calySettings,
    updateCalySettings,
    isCalyListening,
    setIsCalyListening,
    calyTranscript,
    calyLastResponse,
    speakWithCaly,
    triggerCalyPrompt,
    activeProject,
  } = useApp();

  const [testInput, setTestInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [micTested, setMicTested] = useState(false);

  const handleTestMic = () => {
    setIsCalyListening(true);
    setMicTested(true);
    speakWithCaly("Microphone test successful! I'm Caly, ready to build and optimize your applications.");
    confetti({ particleCount: 40, spread: 50 });
  };

  const handleTestPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testInput.trim()) return;
    const q = testInput.trim();
    setTestInput('');
    setIsProcessing(true);
    await triggerCalyPrompt(q);
    setIsProcessing(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 sm:p-8 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
            <Mic className="w-5 h-5" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            Caly Voice & Text AI Assistant Settings
          </h1>
        </div>
        <p className="text-xs text-slate-400">
          Configure real-time voice activation, "Hey Caly" wake-word listening, speech synthesis, and project co-pilot preferences.
        </p>
      </div>

      {/* Main Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Configuration & Wake Word (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-sm">Assistant Preferences</h3>
            <p className="text-xs text-slate-400">Wake word detection and voice interaction rules</p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Toggle Enable Caly */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white text-sm">Enable Caly AI Assistant</span>
                <p className="text-slate-400 text-[11px]">Show floating assistant across all workspaces</p>
              </div>
              <input
                type="checkbox"
                checked={calySettings.enabled}
                onChange={(e) => updateCalySettings({ enabled: e.target.checked })}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            {/* Toggle Wake Word Detection */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white text-sm">Wake Word Activation</span>
                  <span className="px-1.5 py-0.2 bg-indigo-500/20 text-indigo-300 rounded font-mono text-[9px]">
                    "Hey Caly"
                  </span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  Say <strong className="text-cyan-300">"Hey Caly"</strong> to start voice input, and <strong className="text-rose-300">"Caly Stop"</strong> to deactivate.
                </p>
              </div>
              <input
                type="checkbox"
                checked={calySettings.wakeWordEnabled}
                onChange={(e) => updateCalySettings({ wakeWordEnabled: e.target.checked })}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            {/* Toggle Voice Output Speech */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white text-sm">Speech Audio Synthesis</span>
                <p className="text-slate-400 text-[11px]">Read answers and explainer scripts out loud</p>
              </div>
              <input
                type="checkbox"
                checked={calySettings.voiceResponseEnabled}
                onChange={(e) => updateCalySettings({ voiceResponseEnabled: e.target.checked })}
                className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
              />
            </div>

            {/* Voice Engine & Clarity Selector */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block font-semibold text-slate-300">Caly Studio Voice Engine</label>
                <span className="text-[10px] text-cyan-400 font-mono font-bold">Ultra-HD Clarity</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'natural', name: 'Natural Neural', desc: 'Ultra-clear human cadence' },
                  { id: 'google', name: 'Google Studio', desc: 'Crisp conversational AI' },
                  { id: 'apple', name: 'Apple Samantha', desc: 'Studio broadcast clarity' },
                  { id: 'deep', name: 'Deep AI Guy', desc: 'Warm executive timbre' },
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      updateCalySettings({ voiceName: v.name, voiceStyle: v.id as any });
                      speakWithCaly(`Voice engine updated to ${v.name}. Ready for voice commands.`);
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      calySettings.voiceStyle === v.id || calySettings.voiceName === v.name
                        ? 'bg-indigo-600/30 text-white border-indigo-500 ring-1 ring-indigo-500/50'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">{v.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{v.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Speech Rate Control */}
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Speech Cadence & Speed</span>
                <span className="font-mono text-cyan-400 font-bold">{calySettings.speechSpeed || 1.0}x</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="1.3"
                step="0.05"
                value={calySettings.speechSpeed || 1.0}
                onChange={(e) => updateCalySettings({ speechSpeed: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                <span>0.8x (Deliberate)</span>
                <span>1.0x (Optimal)</span>
                <span>1.3x (Rapid)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Interactive Voice Playground (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-white text-sm">Interactive Voice Sandbox</h3>
            </div>
            <span
              className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold font-mono ${
                isCalyListening
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {isCalyListening ? 'Mic Active' : 'Standby'}
            </span>
          </div>

          {/* Microphone Test Button & Visualizer */}
          <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-3">
            <button
              onClick={handleTestMic}
              className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white shadow-xl transition-all ${
                isCalyListening
                  ? 'bg-rose-600 animate-pulse ring-4 ring-rose-500/30'
                  : 'bg-gradient-to-tr from-indigo-600 to-cyan-500 hover:scale-105'
              }`}
            >
              <Mic className="w-7 h-7" />
            </button>

            <div>
              <p className="font-bold text-white text-xs">
                {isCalyListening ? 'Listening for "Hey Caly" or command...' : 'Click to Test Voice Input & Output'}
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">
                Target Workspace: {activeProject?.title || 'Global Studio'}
              </p>
            </div>

            {/* Soundwave animation */}
            {isCalyListening && (
              <div className="flex items-center justify-center gap-1.5 py-2">
                {[12, 24, 16, 28, 14, 20, 8].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-rose-500 rounded-full animate-bounce"
                    style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
                  ></div>
                ))}
              </div>
            )}
          </div>

          {/* Caly Speech Response Bubble */}
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-indigo-400 font-bold">
              <span className="flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5" /> Caly Spoken Output
              </span>
              <button
                onClick={() => speakWithCaly(calyLastResponse)}
                className="text-slate-400 hover:text-white"
              >
                Replay Audio
              </button>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">{calyLastResponse}</p>
          </div>

          {/* Text Test Input */}
          <form onSubmit={handleTestPrompt} className="flex gap-2">
            <input
              type="text"
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              placeholder="Ask Caly something (e.g. How do I publish to iOS?)..."
              className="flex-1 px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isProcessing}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
