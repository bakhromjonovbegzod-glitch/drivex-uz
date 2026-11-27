import React from 'react';
import { Award, ShieldCheck, Flame, Cpu, CheckCircle } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-32 bg-[#05070B] overflow-hidden">
      {/* Background Cinematic Lighting */}
      <div className="absolute top-1/2 right-10 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Composition with Glass Accents */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-blue-500/30 group">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85"
                alt="Luxury Automotive Cockpit and Experience"
                className="w-full h-[520px] object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent opacity-80" />

              {/* Floating Overlay Badge 1 */}
              <div className="absolute bottom-8 left-8 right-8 glass-panel p-5 rounded-2xl border border-blue-500/40 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/50 flex items-center justify-center text-cyan-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Dunyo Standartlari</div>
                    <div className="text-sm font-bold text-white">Yevropa Sertifikatlangan Dileri</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Spec Box */}
            <div className="absolute -top-6 -right-6 hidden sm:block glass-panel p-4 rounded-2xl border border-blue-500/40 backdrop-blur-xl shadow-[0_0_30px_rgba(22,119,255,0.3)]">
              <div className="text-2xl font-black text-white">100%</div>
              <div className="text-[10px] font-mono uppercase text-blue-400">Orijinal Ehtiyot Qismlar</div>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              Bizning Falsafamiz
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-tight">
              MORE THAN A CAR.
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                IT'S AN EXPERIENCE.
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              Biz shunchaki avtomobil sotmaymiz. Biz har bir burilishda yurak urishingizni tezlashtiradigan, cheksiz erkinlik va texnologik san'at asarini taqdim etamiz.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              DRIVE X – bu zamonaviy avtomobil ixlosmandlari uchun maxsus yaratilgan ekotizim. Biz dunyoning eng nufuzli ishlab chiqaruvchilari bilan to'g'ridan-to'g'ri ishlab, individual buyurtma, tuning, rasmiy kafolat va VIP darajadagi xizmatni ta'minlaymiz.
            </p>

            {/* Key Advantages Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="glass-panel p-4 rounded-xl border border-blue-500/20">
                <div className="flex items-center gap-2.5 text-blue-400 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase font-bold text-white">To'liq Kafolat</span>
                </div>
                <p className="text-xs text-slate-400">4 yillik xalqaro zavod kafolati va tunu-kun servis xizmati.</p>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-blue-500/20">
                <div className="flex items-center gap-2.5 text-blue-400 mb-1">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-mono uppercase font-bold text-white">Eksklyuziv Yetkazish</span>
                </div>
                <p className="text-xs text-slate-400">Germaniya va Italiyadan yopiq konteynerlarda eng qisqa muddatda.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
