import React, { useState } from 'react';
import { Car, CATEGORIES } from '../data/cars';
import { Gauge, Zap, Compass, ArrowRight, SlidersHorizontal, Check, Eye } from 'lucide-react';

interface FeaturedCarsProps {
  cars: Car[];
  onSelectCar: (carId: string) => void;
  onToggleCompare: (carId: string) => void;
  comparedCarIds: string[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
}

export const FeaturedCars: React.FC<FeaturedCarsProps> = ({
  cars,
  onSelectCar,
  onToggleCompare,
  comparedCarIds,
  selectedCategory,
  onSelectCategory,
}) => {
  const filteredCars =
    selectedCategory === 'all'
      ? cars
      : cars.filter((c) => c.category === selectedCategory);

  return (
    <section id="cars" className="relative py-24 bg-[#05070B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Sarlavha va filtrlar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/20 text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Eksklyuziv kolleksiya
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase">
              Tanlangan <span className="text-blue-500">Superkarlar</span>
            </h2>
            <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
              Dunyodagi eng sara avtomobil brendlari: BMW M, Mercedes AMG, Porsche, Lamborghini va Audi.
            </p>
          </div>

          {/* Toifa tugmalari */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 glass-panel rounded-2xl border border-blue-500/20">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wide rounded-xl transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Avtomobillar ro'yxati */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCars.map((car) => {
            const isCompared = comparedCarIds.includes(car.id);

            return (
              <div
                key={car.id}
                className="group relative rounded-2xl overflow-hidden glass-panel glass-panel-hover border border-blue-500/20 flex flex-col justify-between"
              >
                {/* Yuqori nishon va taqqoslash tugmasi */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold bg-blue-950/85 border border-blue-500/40 text-blue-300">
                    {car.badge || 'EKSKLYUZIV'}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleCompare(car.id);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                      isCompared
                        ? 'bg-blue-600 text-white'
                        : 'bg-black/65 text-slate-300 border border-white/10 hover:border-blue-400 hover:text-white'
                    }`}
                  >
                    {isCompared ? <Check className="w-3.5 h-3.5" /> : <SlidersHorizontal className="w-3.5 h-3.5" />}
                    <span>{isCompared ? 'Tanlangan' : 'Taqqoslash'}</span>
                  </button>
                </div>

                {/* Rasm */}
                <div
                  onClick={() => onSelectCar(car.id)}
                  className="relative h-60 w-full overflow-hidden cursor-pointer bg-[#091024] flex items-center justify-center"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Batafsil ko'rish
                    </span>
                  </div>
                </div>

                {/* Ma'lumotlar */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                      {car.categoryLabel}
                    </div>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-blue-300 transition-colors">
                      {car.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{car.subtitle}</p>
                  </div>

                  {/* Xususiyatlar */}
                  <div className="grid grid-cols-3 gap-2 py-4 my-4 border-y border-white/5">
                    <div className="text-center p-2 rounded-xl bg-white/[0.02]">
                      <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center gap-1">
                        <Gauge className="w-3 h-3 text-blue-400" />
                        Quvvat
                      </div>
                      <div className="text-sm font-extrabold text-white mt-0.5">{car.horsepower} o.k.</div>
                    </div>

                    <div className="text-center p-2 rounded-xl bg-white/[0.02]">
                      <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center gap-1">
                        <Zap className="w-3 h-3 text-cyan-400" />
                        0–100
                      </div>
                      <div className="text-sm font-extrabold text-white mt-0.5">{car.acceleration} s</div>
                    </div>

                    <div className="text-center p-2 rounded-xl bg-white/[0.02]">
                      <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center gap-1">
                        <Compass className="w-3 h-3 text-blue-400" />
                        Tezlik
                      </div>
                      <div className="text-sm font-extrabold text-white mt-0.5">{car.topSpeed} km/s</div>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400 mb-4 flex items-center justify-between gap-2">
                    <span>Dvigatel:</span>
                    <span className="text-white font-medium text-right truncate">{car.engine}</span>
                  </div>

                  {/* Narx va tugma */}
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-slate-400">Boshlang'ich narx</div>
                      <div className="text-xl font-black text-white tracking-tight">
                        {car.formattedPrice}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCar(car.id)}
                      className="px-4 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/40 hover:border-blue-500 text-blue-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                    >
                      <span>Batafsil</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
