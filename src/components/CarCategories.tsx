import React from 'react';
import { CATEGORIES } from '../data/cars';
import { ArrowUpRight, Zap, Shield, Sparkles } from 'lucide-react';

interface CarCategoriesProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CarCategories: React.FC<CarCategoriesProps> = ({ onSelectCategory }) => {
  const displayCategories = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <section id="categories" className="relative py-28 bg-[#05070B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Segmentlar
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Avtomobil <span className="text-blue-500">Toifalari</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Har bir hayot tarzi va istak uchun moslashtirilgan sinflar. Trek rekordchisidan tortib oilaviy lyuks sayohatlargacha.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCategories.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative h-96 rounded-2xl overflow-hidden border border-blue-500/20 cursor-pointer transition-all duration-500 hover:border-blue-400 hover:shadow-[0_0_35px_rgba(22,119,255,0.3)] ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-90"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/50 to-transparent" />
              <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Category Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-black/60 border border-white/10 text-cyan-400 backdrop-blur-md">
                    {cat.count} ta Model
                  </span>
                  <div className="w-10 h-10 rounded-full glass-panel border border-blue-500/30 flex items-center justify-center text-white group-hover:bg-blue-600 group-hover:border-blue-400 transition-all">
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white uppercase group-hover:text-blue-300 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-md line-clamp-2">
                    {cat.desc}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs font-mono uppercase text-blue-400 font-semibold">
                    <span>Modellarni ko'rish</span>
                    <span className="w-4 h-[1px] bg-blue-400 group-hover:w-8 transition-all" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
