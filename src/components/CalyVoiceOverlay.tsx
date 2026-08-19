import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Mic, MicOff, Volume2, X, Sparkles, Send, Loader2 } from 'lucide-react';
import { studioAudio } from '../services/soundEffects';

export const CalyVoiceOverlay: React.FC = () => {
  const {
    calySettings,
    isCalyListening,
    setIsCalyListening,
    calyTranscript,
    calyLastResponse,
    triggerCalyPrompt,
    speakWithCaly,
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition for manual mic toggle
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsCalyListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        if (event.results[0].isFinal) {
          setIsCalyListening(false);
          if (transcript.trim()) {
            handleVoicePrompt(transcript.trim());
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsCalyListening(false);
      };

      recognition.onend = () => {
        setIsCalyListening(false);
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.warn('Speech recognition setup error:', e);
      setSpeechSupported(false);
    }
  }, []);

  const handleToggleMic = () => {
    if (!isCalyListening) {
      studioAudio.playChime('wake');
      try {
        if (recognitionRef.current) {
          recognitionRef.current.start();
        } else {
          // Fallback simulation if speech recognition is restricted in iframe
          setIsCalyListening(true);
          speakWithCaly('Hey! I am listening. What would you like to build or customize?');
          setTimeout(() => {
            setIsCalyListening(false);
          }, 3500);
        }
      } catch (e) {
        // If already started or restricted
        setIsCalyListening(true);
        speakWithCaly('Caly voice assistant is ready. How can I help you today?');
        setTimeout(() => setIsCalyListening(false), 2500);
      }
    } else {
      studioAudio.playChime('tap');
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      setIsCalyListening(false);
      window.speechSynthesis?.cancel();
    }
  };

  const handleVoicePrompt = async (text: string) => {
    setIsProcessing(true);
    await triggerCalyPrompt(text);
    setIsProcessing(false);
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const msg = inputVal.trim();
    setInputVal('');
    setIsProcessing(true);
    await triggerCalyPrompt(msg);
    setIsProcessing(false);
  };

  if (!calySettings.enabled) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {!isExpanded ? (
        <div className="flex items-center gap-2">
          <button
            id="caly-voice-trigger-btn"
            onClick={() => setIsExpanded(true)}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl shadow-xl backdrop-blur-md border transition-all duration-200 cursor-pointer ${
              isCalyListening
                ? 'bg-rose-600/90 text-white border-rose-400 shadow-rose-600/40 animate-pulse'
                : 'bg-slate-900/90 text-slate-200 hover:text-white border-slate-800 hover:border-indigo-500/50 shadow-black/40'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                isCalyListening ? 'bg-white text-rose-600' : 'bg-indigo-600 text-white'
              }`}
            >
              {isCalyListening ? <Mic className="w-3.5 h-3.5 animate-bounce" /> : <Sparkles className="w-3.5 h-3.5" />}
            </div>

            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold">Caly Assistant</span>
                {calySettings.wakeWordEnabled && (
                  <span className="text-[9px] px-1.5 py-0.2 bg-indigo-500/20 text-indigo-300 rounded font-mono">
                    "Hey Caly"
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400">
                {isCalyListening ? 'Listening... speak now' : 'Voice & Text Active'}
              </p>
            </div>
          </button>
        </div>
      ) : (
        <div className="w-80 sm:w-96 bg-slate-950/95 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl p-4 space-y-3.5 animate-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                C
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  Caly AI Assistant
                  <span className="text-[9px] px-1 bg-emerald-500/20 text-emerald-400 rounded">Online</span>
                </h4>
                <p className="text-[10px] text-slate-400">Natural Voice & Prompt Co-Pilot</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleToggleMic}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isCalyListening
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
                title={isCalyListening ? 'Stop Listening' : 'Speak to Caly'}
              >
                {isCalyListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setIsExpanded(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Soundwave Animation during active voice */}
          {isCalyListening && (
            <div className="flex items-center justify-center gap-1.5 py-2 bg-slate-900/80 rounded-xl border border-rose-500/30">
              <div className="w-1.5 h-4 bg-rose-500 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-7 bg-rose-400 rounded-full animate-bounce [animation-delay:0.1s]"></div>
              <div className="w-1.5 h-5 bg-rose-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-8 bg-rose-400 rounded-full animate-bounce [animation-delay:0.3s]"></div>
              <div className="w-1.5 h-4 bg-rose-500 rounded-full animate-bounce [animation-delay:0.15s]"></div>
              <span className="text-xs text-rose-300 font-semibold ml-2">Listening... speak your request</span>
            </div>
          )}

          {/* Caly Speech Balloon */}
          <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800/80 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-indigo-400 font-semibold">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Caly Response
              </span>
              <button
                onClick={() => speakWithCaly(calyLastResponse)}
                className="text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                title="Play Audio Output"
              >
                <Volume2 className="w-3 h-3" /> Play Voice
              </button>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {isProcessing ? (
                <span className="flex items-center gap-2 text-indigo-300">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Thinking...
                </span>
              ) : (
                calyLastResponse
              )}
            </p>
          </div>

          {/* Transcript preview if speaking */}
          {calyTranscript && (
            <p className="text-[10px] text-slate-400 italic truncate">
              User query: "{calyTranscript}"
            </p>
          )}

          {/* Quick Voice Prompt Suggestions */}
          <div className="flex flex-wrap gap-1.5 text-[10px]">
            {[
              'How do I publish live?',
              'How to sell my app?',
              'Explain Android compliance',
              'Build a fitness app',
            ].map((suggest) => (
              <button
                key={suggest}
                onClick={() => handleVoicePrompt(suggest)}
                className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                {suggest}
              </button>
            ))}
          </div>

          {/* Text input form */}
          <form onSubmit={handleManualSubmit} className="flex gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask Caly or enter a command..."
              className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isProcessing}
              className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shrink-0 flex items-center justify-center cursor-pointer"
            >
              {isProcessing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
