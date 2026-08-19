import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Layers,
  Smartphone,
  Tablet,
  Laptop,
  Monitor,
  Rotate3d,
  Sliders,
  Sparkles,
  ArrowRight,
  Maximize2,
  CheckCircle2,
  Tv,
  RefreshCw,
  SunMedium,
} from 'lucide-react';

type DeviceType = 'iphone16' | 'pixel9' | 'ipadpro' | 'macbook' | 'desktop4k';

export const Preview3DView: React.FC = () => {
  const { activeProject, setActiveSection } = useApp();

  const [device, setDevice] = useState<DeviceType>('iphone16');
  const [rotateX, setRotateX] = useState(12);
  const [rotateY, setRotateY] = useState(-15);
  const [rotateZ, setRotateZ] = useState(0);
  const [finish, setFinish] = useState<'titanium-dark' | 'silver' | 'natural-gold'>('titanium-dark');
  const [resolution, setResolution] = useState<'1080p' | '2k' | '4k'>('4k');
  const [isLiveActive, setIsLiveActive] = useState(true);

  const devicesConfig = {
    iphone16: {
      name: 'iPhone 16 Pro Max',
      aspect: 'w-[375px] h-[780px]',
      borderRadius: 'rounded-[50px]',
      bezel: 'p-3.5',
      speaker: true,
      dynamicIsland: true,
      category: 'Mobile Flagship',
    },
    pixel9: {
      name: 'Google Pixel 9 Pro',
      aspect: 'w-[380px] h-[780px]',
      borderRadius: 'rounded-[44px]',
      bezel: 'p-3',
      cameraHole: true,
      category: 'Android Flagship',
    },
    ipadpro: {
      name: 'iPad Pro 13" (M4 OLED)',
      aspect: 'w-[680px] h-[860px]',
      borderRadius: 'rounded-[36px]',
      bezel: 'p-4',
      category: 'Tablet Pro',
    },
    macbook: {
      name: 'MacBook Pro 16" Liquid Retina',
      aspect: 'w-[780px] h-[520px]',
      borderRadius: 'rounded-[20px]',
      bezel: 'p-3 pb-6',
      notch: true,
      category: 'Desktop Pro',
    },
    desktop4k: {
      name: '4K Studio Ultrawide Display',
      aspect: 'w-[840px] h-[540px]',
      borderRadius: 'rounded-[16px]',
      bezel: 'p-2.5 pb-8',
      category: '4K UHD HDR',
    },
  };

  const currDev = devicesConfig[device];

  const finishColors = {
    'titanium-dark': 'border-slate-800 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 shadow-slate-950/80',
    silver: 'border-slate-400 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-cyan-950/40',
    'natural-gold': 'border-amber-700/60 bg-gradient-to-b from-amber-900/40 via-slate-900 to-slate-950 shadow-amber-950/40',
  };

  const reset3D = () => {
    setRotateX(0);
    setRotateY(0);
    setRotateZ(0);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full text-xs font-semibold mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Page 5 • High-Definition 3D & 4K Spatial Simulation</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            3D Spatial & 4K Multi-Device Inspection
          </h1>
        </div>

        {/* Resolution switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-semibold">Render Mode:</span>
          <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono">
            {(['1080p', '2k', '4k'] as const).map((res) => (
              <button
                key={res}
                onClick={() => setResolution(res)}
                className={`px-3 py-1 rounded-lg uppercase font-bold transition-all ${
                  resolution === res
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 3D Canvas + Controls Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: 3D Stage Viewport (8 cols) */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col items-center justify-center min-h-[720px] relative overflow-hidden">
          {/* Subtle 3D Studio Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"></div>

          {/* Perspective Container */}
          <div
            className="w-full flex items-center justify-center py-6 transition-all duration-300"
            style={{
              perspective: '1200px',
            }}
          >
            {/* 3D Rotated Device Wrapper */}
            <div
              className={`relative transition-transform duration-200 border-8 ${finishColors[finish]} ${currDev.borderRadius} ${currDev.bezel} shadow-2xl flex flex-col`}
              style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Dynamic Island / Speaker for iPhone */}
              {device === 'iphone16' && (
                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 w-24 h-6 bg-black rounded-full flex items-center justify-between px-2 shadow-md">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700"></div>
                  <div className="w-2 h-2 rounded-full bg-indigo-500/30"></div>
                </div>
              )}

              {/* Camera punch hole for Pixel */}
              {device === 'pixel9' && (
                <div className="absolute top-5 left-1/2 -translate-x-1/2 z-30 w-3.5 h-3.5 bg-black rounded-full border border-slate-700"></div>
              )}

              {/* Glass Screen Frame Containing Live Interactive App */}
              <div
                className={`overflow-hidden rounded-[32px] bg-slate-900 border border-slate-800 shadow-inner ${currDev.aspect}`}
              >
                <iframe
                  title="3D Live Test"
                  srcDoc={activeProject?.previewHtml || '<body class="p-8 text-white">Nino App Preview</body>'}
                  className="w-full h-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
              </div>

              {/* Realistic glass reflection highlight */}
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
            </div>
          </div>

          {/* Bottom Floating 3D HUD */}
          <div className="relative z-10 mt-auto flex items-center justify-between w-full pt-4 border-t border-slate-800/80 text-xs text-slate-400">
            <span className="font-mono flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {currDev.name} • {resolution.toUpperCase()} HDR Render
            </span>

            <button
              onClick={reset3D}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 font-semibold flex items-center gap-1 transition-all"
            >
              <Rotate3d className="w-3.5 h-3.5 text-indigo-400" />
              <span>Reset 3D Angle</span>
            </button>
          </div>
        </div>

        {/* Right Side: Device Selection & 3D Sliders (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Device Selector */}
          <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Target Device Form Factor
            </h3>

            <div className="space-y-2">
              {[
                { id: 'iphone16', name: 'iPhone 16 Pro Max', icon: Smartphone, desc: '6.9" Super Retina XDR' },
                { id: 'pixel9', name: 'Google Pixel 9 Pro', icon: Smartphone, desc: '6.8" Actua OLED 120Hz' },
                { id: 'ipadpro', name: 'iPad Pro 13" M4', icon: Tablet, desc: 'Tandem Ultra Retina OLED' },
                { id: 'macbook', name: 'MacBook Pro 16"', icon: Laptop, desc: 'Liquid Retina XDR Pro' },
                { id: 'desktop4k', name: '4K Studio Ultrawide', icon: Monitor, desc: '3840x2160 HDR 10-bit' },
              ].map((d) => {
                const Icon = d.icon;
                const isSelected = device === d.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setDevice(d.id as DeviceType)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20' : 'bg-slate-800'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-xs">{d.name}</p>
                        <p className={`text-[10px] ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>{d.desc}</p>
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Gyroscope & Rotation Sliders */}
          <div className="p-5 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              <span>3D Spatial Transform</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Tilt Pitch (X-Axis)</span>
                  <span className="font-mono font-bold text-white">{rotateX}°</span>
                </div>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  value={rotateX}
                  onChange={(e) => setRotateX(Number(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-950 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Yaw Rotation (Y-Axis)</span>
                  <span className="font-mono font-bold text-white">{rotateY}°</span>
                </div>
                <input
                  type="range"
                  min="-60"
                  max="60"
                  value={rotateY}
                  onChange={(e) => setRotateY(Number(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-950 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Roll Angle (Z-Axis)</span>
                  <span className="font-mono font-bold text-white">{rotateZ}°</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={rotateZ}
                  onChange={(e) => setRotateZ(Number(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-950 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Chassis Metallic Finish Switcher */}
            <div className="pt-2 border-t border-slate-800">
              <label className="block text-xs font-semibold text-slate-300 mb-2">Chassis Metallic Finish</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'titanium-dark', label: 'Dark Titanium' },
                  { id: 'silver', label: 'Space Silver' },
                  { id: 'natural-gold', label: 'Desert Gold' },
                ].map((fin) => (
                  <button
                    key={fin.id}
                    onClick={() => setFinish(fin.id as any)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                      finish === fin.id
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {fin.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer Next */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => setActiveSection('branding-video')}
          className="px-4 py-2 text-xs text-slate-400 hover:text-white font-semibold"
        >
          ← Back to Branding & Video
        </button>

        <button
          id="preview3d-next-publishing-btn"
          onClick={() => setActiveSection('publishing')}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-900/40 transition-all cursor-pointer"
        >
          <span>Next: Deployment & Publishing Page</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
