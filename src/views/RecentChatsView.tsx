import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Clock,
  MessageSquare,
  Play,
  Copy,
  Check,
  Search,
  Sparkles,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

export const RecentChatsView: React.FC = () => {
  const { recentChats, createNewProject, setActiveSection } = useApp();
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredChats = recentChats.filter(
    (c) =>
      c.prompt.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.platform.toLowerCase().includes(search.toLowerCase())
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResume = (prompt: string, platform: any) => {
    createNewProject(prompt, platform);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Recent Chats (Last 24 Hours)</h1>
        </div>
        <p className="text-xs text-slate-400">
          Replay or resume prompt creation sessions recorded within the past 24 hours.
        </p>
      </div>

      {/* Search Filter */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter recent prompts by keywords..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Chat History List */}
      <div className="space-y-3">
        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{chat.title}</h3>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="font-mono">{new Date(chat.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span>•</span>
                    <span className="capitalize text-indigo-300 font-semibold">{chat.platform}</span>
                    <span>•</span>
                    <span>{chat.messagesCount} iterations</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopy(chat.id, chat.prompt)}
                  className="p-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-xs transition-colors"
                  title="Copy Prompt"
                >
                  {copiedId === chat.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>

                <button
                  onClick={() => handleResume(chat.prompt, chat.platform)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg shadow-sm transition-all"
                >
                  <Play className="w-3 h-3 fill-white" />
                  <span>Resume</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 leading-relaxed font-mono">
              "{chat.prompt}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
