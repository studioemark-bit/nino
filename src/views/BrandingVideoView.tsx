import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { generateLogoWithAI } from '../services/api';
import {
  Video,
  Sparkles,
  Upload,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Plus,
  Volume2,
  VolumeX,
  Palette,
  Image as ImageIcon,
  Film,
  Layers,
  Wand2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const BrandingVideoView: React.FC = () => {
  const { activeProject, updateActiveProject, setActiveSection, speakWithCaly } = useApp();

  const [logoPrompt, setLogoPrompt] = useState('Minimalist geometric tech symbol with gradient lighting');
  const [logoStyle, setLogoStyle] = useState('modern');
  const [isGeneratingLogo, setIsGeneratingLogo] = useState(false);
  const [generatedLogoSvg, setGeneratedLogoSvg] = useState<string | null>(
    activeProject?.branding?.customLogoSvg || null
  );

  // Video Generator State
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isRegeneratingVideo, setIsRegeneratingVideo] = useState(false);

  const defaultScenes = activeProject?.branding?.videoScenes || [
    {
      id: 'sc1',
      timestamp: '0:00 - 0:35',
      title: 'Introduction & Problem Statement',
      script: `Introducing ${activeProject?.title || 'this app'}, an all-in-one platform built to redefine digital productivity with intelligent workflows and real-time synchronization.`,
      visualCue: 'High-definition 3D phone model rotating with branded splash logo and ambient glow',
      graphicStyle: '3D Studio Camera Motion',
    },
    {
      id: 'sc2',
      timestamp: '0:35 - 1:20',
      title: 'Core Features & User Demonstration',
      script: `Users can effortlessly interact with dynamic data, configure personalized preferences, and utilize ${(activeProject?.features || []).slice(0, 3).join(', ')}.`,
      visualCue: 'Live interactive app screencast showcasing smooth 60fps micro-interactions and widgets',
      graphicStyle: 'High-Res Screencast',
    },
    {
      id: 'sc3',
      timestamp: '1:20 - 2:05',
      title: 'Cross-Platform Experience & Cloud Sync',
      script: `Available seamlessly across iOS App Store, Google Play Store, and high-speed Web Edge CDN with instant biometric security.`,
      visualCue: 'Triple multi-device bento showcase with iPhone, iPad Pro, and 4K desktop display',
      graphicStyle: 'Multi-Screen Perspective',
    },
    {
      id: 'sc4',
      timestamp: '2:05 - 2:45',
      title: 'Call to Action & Download Link',
      script: `Experience the future today. Scan the QR code or install the binary directly from Nino by Vision Bots.`,
      visualCue: 'Scannable installation QR code with app store download badges',
      graphicStyle: 'Outro Card & Badges',
    },
  ];

  const [scenes, setScenes] = useState(defaultScenes);

  // Handle AI Logo Generation
  const handleGenerateLogo = async () => {
    if (!activeProject) return;
    setIsGeneratingLogo(true);
    try {
      const svg = await generateLogoWithAI(activeProject.title, logoPrompt, logoStyle);
      setGeneratedLogoSvg(svg);
      confetti({ particleCount: 50, spread: 60 });
    } catch (e) {
      console.warn('Logo gen error:', e);
    } finally {
      setIsGeneratingLogo(false);
    }
  };

  // Handle Logo Upload
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        updateActiveProject({
          branding: {
            ...activeProject?.branding,
            customLogoUrl: url,
          },
        });
        confetti({ particleCount: 40, spread: 50 });
      };
      reader.readAsDataURL(file);
    }
  };

  // Video playback timer
  useEffect(() => {
    let interval: any = null;
    if (isVideoPlaying) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) {
            setIsVideoPlaying(false);
            return 0;
          }
          const next = prev + 1;
          // Scene calculation (4 scenes across 100%)
          const scIdx = Math.min(Math.floor((next / 100) * scenes.length), scenes.length - 1);
          setActiveSceneIndex(scIdx);
          return next;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isVideoPlaying, scenes.length]);

  // Voiceover audio trigger on scene change
  useEffect(() => {
    if (isVideoPlaying && !isMuted && scenes[activeSceneIndex]) {
      speakWithCaly(scenes[activeSceneIndex].script);
    }
  }, [activeSceneIndex, isVideoPlaying, isMuted]);

  // Apply Media / Branding to Project
  const handleAddMediaToProject = () => {
    updateActiveProject({
      branding: {
        ...activeProject?.branding,
        customLogoSvg: generatedLogoSvg || activeProject?.branding?.customLogoSvg,
        videoGenerated: true,
        videoTitle: `${activeProject?.title} Official Explainer Video`,
        videoDurationSeconds: 165,
        videoScenes: scenes,
      },
    });

    confetti({ particleCount: 80, spread: 70 });
  };

  // Regenerate video script with AI
  const handleRegenerateVideo = () => {
    setIsRegeneratingVideo(true);
    setTimeout(() => {
      setIsRegeneratingVideo(false);
      setScenes([
        {
          id: 'sc1_new',
          timestamp: '0:00 - 0:40',
          title: 'The Next Generation of ' + (activeProject?.category || 'App'),
          script: `Discover ${activeProject?.title || 'this app'} — architected with cutting-edge responsive UI, real-time sync, and fluid gesture navigation.`,
          visualCue: 'Dynamic cinematic camera sweep around 3D device frame with neon particle trail',
          graphicStyle: '3D Cinematic Intro',
        },
        {
          id: 'sc2_new',
          timestamp: '0:40 - 1:30',
          title: 'Deep Dive: Core Workflows',
          script: `Everything you need to master your ${activeProject?.category || 'digital'} goals with zero friction and automated cloud backups.`,
          visualCue: 'High-speed screencast demonstrating live action toggles and telemetry charts',
          graphicStyle: 'Live Interactive Walkthrough',
        },
        {
          id: 'sc3_new',
          timestamp: '1:30 - 2:30',
          title: 'Enterprise Security & Deployment',
          script: `Built for scale. Deploy to custom domains, publish to native app stores, or install locally in seconds.`,
          visualCue: 'Parallel deployment visual matrix and installation QR code',
          graphicStyle: 'Outro Showcase',
        },
      ]);
      confetti({ particleCount: 50, spread: 60 });
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full text-xs font-semibold">
          <Film className="w-3.5 h-3.5" />
          <span>Page 4 • Branding & Video Synthesis</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Branding Assets & 1-to-3-Minute Explainer Video Generator
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
          Generate custom vector SVG logos and auto-produce an animated high-fidelity explainer trailer with scene-by-scene script narration to showcase your app.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Section 1: Logo & Brand Assets (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <h3 className="font-bold text-white text-xs uppercase tracking-wider">
                AI Logo Generator
              </h3>
            </div>
            <span className="text-[10px] text-indigo-300 font-mono">Vector SVG Engine</span>
          </div>

          {/* Logo Visual Preview Box */}
          <div className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center p-6 relative overflow-hidden group">
            {generatedLogoSvg ? (
              <div
                className="w-32 h-32 flex items-center justify-center transition-transform group-hover:scale-105"
                dangerouslySetInnerHTML={{ __html: generatedLogoSvg }}
              />
            ) : activeProject?.branding?.customLogoUrl ? (
              <img
                src={activeProject.branding.customLogoUrl}
                alt="Logo"
                className="w-32 h-32 object-contain group-hover:scale-105 transition-transform"
              />
            ) : (
              <div className="text-center text-slate-500 space-y-2">
                <ImageIcon className="w-10 h-10 mx-auto text-indigo-500/40" />
                <p className="text-xs">No custom logo generated yet</p>
              </div>
            )}

            <div className="absolute top-2 right-2 flex gap-1">
              <label className="p-1.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer" title="Upload custom image">
                <Upload className="w-3.5 h-3.5" />
                <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            </div>
          </div>

          {/* Generator Controls */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Logo Prompt Concept</label>
              <input
                type="text"
                value={logoPrompt}
                onChange={(e) => setLogoPrompt(e.target.value)}
                placeholder="e.g. Modern gradient bolt with sleek geometry"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {['modern', 'minimalist', 'vibrant 3D'].map((st) => (
                <button
                  key={st}
                  onClick={() => setLogoStyle(st)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold capitalize transition-all ${
                    logoStyle === st
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerateLogo}
              disabled={isGeneratingLogo}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>{isGeneratingLogo ? 'Synthesizing Vector Logo...' : 'Generate New Logo'}</span>
            </button>
          </div>
        </div>

        {/* Section 2: 1-to-3-Minute Explainer Video Showcase (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-white text-xs uppercase tracking-wider">
                1-to-3-Minute Explainer Video Showcase
              </h3>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              Duration: 2m 45s
            </span>
          </div>

          {/* Interactive Video Player Mockup Screen */}
          <div className="relative w-full aspect-video bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between p-5">
            {/* Background Animated Gradient & Scene Graphic */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/60 via-slate-950 to-cyan-950/40 pointer-events-none"></div>

            {/* Scene Header */}
            <div className="relative z-10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                <span className="font-mono text-white font-bold">
                  SCENE 0{activeSceneIndex + 1}: {scenes[activeSceneIndex]?.title}
                </span>
              </div>
              <span className="text-[10px] text-cyan-300 font-mono px-2 py-0.5 bg-cyan-950/80 border border-cyan-800/80 rounded-md">
                {scenes[activeSceneIndex]?.timestamp}
              </span>
            </div>

            {/* Center Visual Mockup */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-3 py-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-500/30 animate-pulse">
                {activeProject?.title?.charAt(0) || 'N'}
              </div>
              <h4 className="text-lg font-black text-white">{activeProject?.title}</h4>
              <p className="text-xs text-indigo-200 max-w-md bg-slate-900/80 p-3 rounded-xl border border-slate-800/80 shadow-md">
                "{scenes[activeSceneIndex]?.script}"
              </p>
            </div>

            {/* Player Controls Bar */}
            <div className="relative z-10 space-y-2 pt-2 bg-slate-950/90 p-2.5 rounded-xl border border-slate-800/80">
              {/* Progress Bar */}
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden cursor-pointer">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-200"
                  style={{ width: `${videoProgress}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                    className="p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all"
                  >
                    {isVideoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => {
                      setVideoProgress(0);
                      setActiveSceneIndex(0);
                      setIsVideoPlaying(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                    title="Restart Video"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                    title={isMuted ? 'Unmute voiceover' : 'Mute voiceover'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
                  </button>
                </div>

                <span className="font-mono text-[10px] text-slate-400">
                  {Math.floor((videoProgress * 165) / 100 / 60)}:
                  {String(Math.floor(((videoProgress * 165) / 100) % 60)).padStart(2, '0')} / 2:45
                </span>
              </div>
            </div>
          </div>

          {/* Scene Timeline Selector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Timeline Scenes ({scenes.length})
              </span>
              <button
                onClick={handleRegenerateVideo}
                disabled={isRegeneratingVideo}
                className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>{isRegeneratingVideo ? 'Synthesizing...' : 'Regenerate Script with AI'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {scenes.map((sc, idx) => (
                <button
                  key={sc.id}
                  onClick={() => {
                    setActiveSceneIndex(idx);
                    setVideoProgress((idx / scenes.length) * 100);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeSceneIndex === idx
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[9px] font-mono text-cyan-400 block font-bold">0{idx + 1}</span>
                  <p className="text-xs font-bold truncate text-slate-200 mt-0.5">{sc.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Add Media to Project Action */}
          <button
            id="branding-add-media-btn"
            onClick={handleAddMediaToProject}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-all border border-slate-700 flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            <span>[Add] Apply Branding & Explainer Video to Project</span>
          </button>
        </div>
      </div>

      {/* Navigation Footer Next */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => setActiveSection('builder')}
          className="px-4 py-2 text-xs text-slate-400 hover:text-white font-semibold"
        >
          ← Back to Interactive Builder
        </button>

        <button
          id="branding-next-preview3d-btn"
          onClick={() => setActiveSection('preview-3d')}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-900/40 transition-all cursor-pointer"
        >
          <span>Next: 3D & 4K Preview Page</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
