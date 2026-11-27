import React from 'react';
import { Play, Sparkles, ChevronRight, Gauge, Zap, Compass } from 'lucide-react';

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
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-14 bg-[#05070B]">
      {/* Yengil radial yorug'lik (GPU qotishisiz) */}
      <div className="absolute inset-0 ambient-blue-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent pointer-events-none" />

      {/* Asosiy kontent */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        {/* Yuqori nishon */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border border-blue-500/30 mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-mono text-cyan-300 font-semibold">
            2026-YIL YANGI AVLOD SUPERKARLARI
          </span>
          <span className="w-px h-3 bg-blue-500/50 hidden sm:inline-block" />
          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline-block">CHEKLANGAN SERIYA</span>
        </div>

        {/* Katta sarlavha */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[0.95] select-none">
          ORZUYINGIZDAGI
          <br />
          <span className="bg-gradient-to-r from-white via-blue-200 to-blue-500 bg-clip-text text-transparent">
            TEZLIK.
          </span>
        </h1>

        {/* Qo'shimcha sarlavha */}
        <p className="mt-5 text-base sm:text-xl font-light text-slate-300 tracking-wide max-w-2xl mx-auto">
          Quvvat. Hashamat. Innovatsiya.
          <span className="block text-xs sm:text-sm text-blue-400 font-normal mt-1.5 tracking-widest uppercase">
            Haqiqiy tezlik va tengsiz hashamatni his eting
          </span>
        </p>

        {/* Asosiy avtomobil tasviri */}
        <div className="relative w-full max-w-4xl my-6 sm:my-8 flex justify-center items-center">
          <div
            className="relative group cursor-pointer w-full"
            onClick={() => onOpenDetails('bmw-m5-competition')}
          >
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=80"
              alt="BMW M5 Competition Lyuks Super Sedan"
              className="w-full max-h-[420px] object-contain mx-auto rounded-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
            />
            <div className="mt-2 text-xs font-mono text-blue-400 opacity-80 group-hover:opacity-100 transition-opacity">
              BMW M5 Competition — Tafsilotlarni ko'rish uchun bosing
            </div>
          </div>
        </div>

        {/* Tezkor ko'rsatkichlar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mb-8">
          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal quvvat</span>
              <Gauge className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-white mt-1">625 o.k.</div>
            <div className="text-[11px] text-blue-400 font-mono mt-0.5">V8 TwinPower Turbo</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>0–100 km/soat</span>
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-white mt-1">3.3 soniya</div>
            <div className="text-[11px] text-cyan-400 font-mono mt-0.5">Tezkor start</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal tezlik</span>
              <Compass className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-white mt-1">305 km/soat</div>
            <div className="text-[11px] text-blue-400 font-mono mt-0.5">M Driver paketi</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-blue-500/20 text-left">
            <div className="text-[11px] font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Uzatma tizimi</span>
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-white mt-1">M xDrive</div>
            <div className="text-[11px] text-cyan-400 font-mono mt-0.5">Aqlli to'liq uzatma</div>
          </div>
        </div>

        {/* Harakat tugmalari */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={onExploreCars}
            className="w-full sm:w-auto neon-blue-btn px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 text-white"
          >
            <span>Avtomobillar katalogi</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onDiscoverMore}
            className="w-full sm:w-auto glass-panel px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 text-white border border-blue-500/30 hover:border-blue-400 hover:bg-blue-950/40 transition-colors"
          >
            <span>Kinematik ko'rgazma</span>
            <Play className="w-4 h-4 fill-blue-400 text-blue-400" />
          </button>
        </div>
      </div>
    </section>
  );
};
