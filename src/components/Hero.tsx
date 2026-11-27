import React, { useState, useEffect } from 'react';
import { Play, Sparkles, ChevronRight, Gauge, Zap, Compass, Volume2, VolumeX } from 'lucide-react';

interface HeroProps {
  onExploreCars: () => void;
  onDiscoverMore: () => void;
  onOpenDetails: (carId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCars,
  onDiscoverMore,
  onOpenDetails,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10 to 10
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-16 bg-[#05070B]">
      {/* Background Neon Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[350px] bg-blue-800/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Animated Glowing Light Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent pointer-events-none" />

      {/* Center Cinematic Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        {/* Subtle Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border border-blue-500/30 mb-8 animate-fade-in shadow-[0_0_20px_rgba(22,119,255,0.25)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-cyan-300 font-semibold">
            2026-YIL YANGI AVLOD SUPERKARLARI
          </span>
          <span className="w-1 h-3 bg-blue-500/50" />
          <span className="text-[11px] font-mono text-slate-400">LIMITED EDITION</span>
        </div>

        {/* Large Cinematic Typography */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white uppercase leading-[0.9] select-none">
          DRIVE YOUR
          <br />
          <span className="bg-gradient-to-r from-white via-blue-200 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_45px_rgba(22,119,255,0.4)]">
            DREAM.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-2xl font-light text-slate-300 tracking-wide max-w-2xl mx-auto">
          Performance. Luxury. Innovation.
          <span className="block text-sm sm:text-base text-blue-400/90 font-normal mt-2 tracking-widest uppercase">
            Haqiqiy tezlik va tengsiz hashamatni his eting
          </span>
        </p>

        {/* Interactive Mouse Parallax Main Car Visual */}
        <div
          className="relative w-full max-w-5xl my-6 sm:my-8 transition-transform duration-200 ease-out flex justify-center items-center"
          style={{
            transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
          }}
        >
          {/* Car Image with Glow */}
          <div className="relative group cursor-pointer" onClick={() => onOpenDetails('bmw-m5-competition')}>
            {/* Blue floor shadow reflection glow */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[90%] h-24 bg-gradient-to-t from-blue-600/40 via-blue-500/10 to-transparent blur-2xl rounded-full pointer-events-none" />
            
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1800&q=85"
              alt="BMW M5 Competition Luxury Super Sedan"
              className="w-full max-h-[480px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] transform group-hover:scale-105 transition-transform duration-700 filter brightness-105 contrast-110"
            />

            {/* Pulsing Inspection Dot */}
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 hidden md:block">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-blue-600 border-2 border-white"></span>
              </span>
              <div className="absolute left-7 -top-2 glass-panel px-3 py-1.5 rounded-lg border border-blue-400/40 text-[11px] font-mono text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                BMW M5 Competition • 625 HP
              </div>
            </div>
          </div>
        </div>

        {/* Floating Live Specification Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mb-10">
          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left hover:border-blue-500/50 transition-all group">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal Quvvat</span>
              <Gauge className="w-3.5 h-3.5 text-blue-400 group-hover:rotate-45 transition-transform" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">625 HP</div>
            <div className="text-[11px] text-blue-400 font-mono mt-0.5">V8 TwinPower Turbo</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left hover:border-blue-500/50 transition-all group">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>0–100 km/h</span>
              <Zap className="w-3.5 h-3.5 text-blue-400 group-hover:scale-125 transition-transform" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">3.3 sek</div>
            <div className="text-[11px] text-cyan-400 font-mono mt-0.5">Ultra tezlanish</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left hover:border-blue-500/50 transition-all group">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal Tezlik</span>
              <Compass className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">305 km/h</div>
            <div className="text-[11px] text-blue-400 font-mono mt-0.5">M Driver's Package</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left hover:border-blue-500/50 transition-all group">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Uzatma Tizimi</span>
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">M xDrive</div>
            <div className="text-[11px] text-cyan-400 font-mono mt-0.5">Intelligent AWD</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onExploreCars}
            className="w-full sm:w-auto neon-blue-btn px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-3 text-white"
          >
            <span>Katalogdagi Mashinalar</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={onDiscoverMore}
            className="w-full sm:w-auto glass-panel px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-3 text-white border border-blue-500/30 hover:border-blue-400 hover:bg-blue-950/40 transition-all"
          >
            <span>3D Shourumni Ko'rish</span>
            <Play className="w-4 h-4 fill-blue-400 text-blue-400" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          onClick={onExploreCars}
          className="mt-14 cursor-pointer flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Pastga aylantiring</span>
          <div className="w-5 h-9 rounded-full border border-blue-500/40 flex items-start justify-center p-1">
            <div className="w-1.5 h-2.5 rounded-full bg-blue-500 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};
