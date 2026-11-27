import React, { useState } from 'react';
import { Car } from '../data/cars';
import { Gauge, Zap, Compass, Sparkles, ArrowRight } from 'lucide-react';

interface CinematicShowcaseProps {
  cars: Car[];
  onSelectCar: (carId: string) => void;
}

export const CinematicShowcase: React.FC<CinematicShowcaseProps> = ({ cars, onSelectCar }) => {
  const showcaseCars = cars.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightingMode, setLightingMode] = useState<'blue' | 'cyan' | 'dark'>('blue');

  const activeCar = showcaseCars[activeIndex];

  const glowClass =
    lightingMode === 'blue'
      ? 'from-blue-600/25 via-blue-900/10 to-transparent'
      : lightingMode === 'cyan'
      ? 'from-cyan-500/25 via-blue-900/10 to-transparent'
      : 'from-slate-700/20 via-slate-900/10 to-transparent';

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-blue-500/25 bg-[#070c18]">
      {/* Fon yoritish effekti */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${glowClass} pointer-events-none transition-colors duration-500`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Chap taraf: Katta kinematik rasm */}
        <div className="lg:col-span-7 relative h-[320px] sm:h-[460px] overflow-hidden group">
          <img
            src={activeCar.image}
            alt={activeCar.name}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-transparent to-black/30" />

          {/* Yuqori nishon */}
          <div className="absolute top-5 left-5 glass-panel px-3.5 py-1.5 rounded-xl border border-blue-500/30 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-blue-300">
              {activeCar.categoryLabel}
            </span>
          </div>

          {/* Yoritish rejimini almashtirish */}
          <div className="absolute bottom-5 left-5 flex items-center gap-2 glass-panel p-1.5 rounded-xl border border-blue-500/25">
            <span className="text-[10px] font-mono uppercase text-slate-400 px-2">Yoritish:</span>
            <button
              type="button"
              onClick={() => setLightingMode('blue')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                lightingMode === 'blue' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Moviy
            </button>
            <button
              type="button"
              onClick={() => setLightingMode('cyan')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                lightingMode === 'cyan' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Kiber
            </button>
            <button
              type="button"
              onClick={() => setLightingMode('dark')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                lightingMode === 'dark' ? 'bg-slate-700 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Tungi
            </button>
          </div>
        </div>

        {/* O'ng taraf: Ma'lumot va model tanlash */}
        <div className="lg:col-span-5 p-6 sm:p-10 space-y-6 relative z-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-blue-400">
              {activeCar.badge || 'EKSKLYUZIV'}
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">{activeCar.name}</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">{activeCar.description}</p>
          </div>

          {/* 3 ta asosiy ko'rsatkich */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-panel p-3 rounded-xl border border-blue-500/20 text-center">
              <Gauge className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <div className="text-sm font-black text-white">{activeCar.horsepower} o.k.</div>
              <div className="text-[10px] font-mono text-slate-400">Quvvat</div>
            </div>
            <div className="glass-panel p-3 rounded-xl border border-blue-500/20 text-center">
              <Zap className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
              <div className="text-sm font-black text-white">{activeCar.acceleration} s</div>
              <div className="text-[10px] font-mono text-slate-400">0–100 km/s</div>
            </div>
            <div className="glass-panel p-3 rounded-xl border border-blue-500/20 text-center">
              <Compass className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <div className="text-sm font-black text-white">{activeCar.topSpeed} km/s</div>
              <div className="text-[10px] font-mono text-slate-400">Maks. tezlik</div>
            </div>
          </div>

          {/* Model almashtirish tugmalari */}
          <div>
            <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">Modelni almashtiring:</div>
            <div className="grid grid-cols-2 gap-2">
              {showcaseCars.map((car, idx) => (
                <button
                  key={car.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-2 rounded-xl text-left text-xs font-semibold border transition-colors truncate ${
                    activeIndex === idx
                      ? 'bg-blue-600/25 border-blue-500 text-white'
                      : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {car.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Narxi</div>
              <div className="text-2xl font-black text-white">{activeCar.formattedPrice}</div>
            </div>

            <button
              type="button"
              onClick={() => onSelectCar(activeCar.id)}
              className="neon-blue-btn px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2"
            >
              <span>Batafsil</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
