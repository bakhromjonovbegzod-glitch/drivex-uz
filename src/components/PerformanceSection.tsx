import React, { useState, useEffect } from 'react';
import { Gauge, Zap, Flame, ShieldCheck, Cpu, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const PerformanceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'aero' | 'powertrain' | 'chassis' | 'intelligent'>('powertrain');

  // Animated stat values state
  const [counter, setCounter] = useState({
    hp: 0,
    accel: 0,
    speed: 0,
    downforce: 0,
  });

  useEffect(() => {
    let currentStep = 0;
    const totalSteps = 40;
    const interval = setInterval(() => {
      currentStep++;
      const progress = Math.min(currentStep / totalSteps, 1);
      // easeOutQuad
      const eased = 1 - (1 - progress) * (1 - progress);

      setCounter({
        hp: Math.round(850 * eased),
        accel: parseFloat((3.2 * (1 - 0.3 * (1 - eased))).toFixed(1)),
        speed: Math.round(330 * eased),
        downforce: Math.round(480 * eased),
      });

      if (currentStep >= totalSteps) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const tabContents = {
    powertrain: {
      title: 'V8 Biturbo & 800V Hybrid Arxitektura',
      desc: 'Avtomobil sanoatining eng ilg\'or quvvat agregati. Ikkita turbokompressor va elektron yordamchi dvigatel orqali zudlik bilan 850+ ot kuchi va 1050 Nm aylanma moment hosil qilinadi.',
      highlights: [
        'Maksimal aylanma moment 1,800 ayl/daq dan boshlab to\'liq mavjud',
        'Titanium klapanlar va quruq karter moylash tizimi',
        '8-bosqichli poyga robot uzatmasi (0.08 soniyada uzatish)',
      ],
      metric: '850+ HP Quvvat',
    },
    aero: {
      title: 'Aktiv Aerodinamika va Havo Oqimi',
      desc: 'Old bamper havo qopqoqlari va orqa faol diffuzor tezlikka qarab o\'z holatini o\'zgartiradi. 300 km/soat tezlikda 480 kg dan ortiq pastga bosuvchi quvvat (downforce) yaratadi.',
      highlights: [
        'Elektron boshqariladigan DRS orqa qanot',
        'G\'ildirak arkalaridagi ventilyatsiya yo\'llari',
        'Cx 0.24 past aerodinamik qarshilik koeffitsienti',
      ],
      metric: '480 KG Downforce',
    },
    chassis: {
      title: 'Moslashuvchan M / AMG Sport Shassi',
      desc: 'Har bir amortizator soniyasiga 500 marta yo\'l qoplamasini skaner qiladi va qattiqlikni moslashtiradi. To\'rt g\'ildirakni burish texnologiyasi bilan burilishlarda tengsiz chaqqonlik.',
      highlights: [
        'M Carbon Keramik tormoz disklari (420 mm old)',
        '4 g\'ildirakli aktiv rul boshqaruvi (All-Wheel Steering)',
        'Elektron cheklangan sirpanishli differensial (e-LSD)',
      ],
      metric: '500 Hz Skanerlash',
    },
    intelligent: {
      title: 'Intellektual Boshqaruv va Telemetriya',
      desc: 'Real vaqt rejimida trek traektoriyasini, tormozlash nuqtalarini va tortish kuchini hisoblovchi DRIVE X sun\'iy intellektli telemetriya moduli.',
      highlights: [
        '10-bosqichli tortish nazorati (Traction Control)',
        'Optik yo\'l holatini tahlil qiluvchi datchiklar',
        'Smartfon orqali to\'liq telemetriya va video tahlili',
      ],
      metric: '10 Rejimli Sozlash',
    },
  };

  return (
    <section id="performance" className="relative py-28 bg-[#070c18] overflow-hidden border-y border-blue-500/10">
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            Yuqori Muhandislik San'ati
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            ENGINEERED TO <span className="text-blue-500">PERFORM</span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base">
            Har bir detal faqat bitta maqsad yo\'lida charxlangan: murosasiz tezlik, mutlaq barqarorlik va yurakni junbishga keltiruvchi haydash quvonchi.
          </p>
        </div>

        {/* 4 Animated Futuristic Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {/* Stat 1 */}
          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 relative overflow-hidden group hover:border-blue-400 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full pointer-events-none transition-all group-hover:scale-125" />
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal Ot Kuchi</span>
              <Flame className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-4xl sm:text-5xl font-black text-white mt-3 flex items-baseline gap-1">
              <span>{counter.hp}</span>
              <span className="text-xl font-bold text-blue-400">+</span>
            </div>
            <div className="text-xs text-blue-400 font-mono mt-1">HP V8 TwinPower Hybrid</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full w-[95%]" />
            </div>
          </div>

          {/* Stat 2 */}
          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 relative overflow-hidden group hover:border-blue-400 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-bl-full pointer-events-none transition-all group-hover:scale-125" />
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>0–100 km/h Tezlanish</span>
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-4xl sm:text-5xl font-black text-white mt-3 flex items-baseline gap-1">
              <span>{counter.accel}</span>
              <span className="text-lg font-bold text-cyan-400">sek</span>
            </div>
            <div className="text-xs text-cyan-400 font-mono mt-1">Launch Control bilan</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[90%]" />
            </div>
          </div>

          {/* Stat 3 */}
          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 relative overflow-hidden group hover:border-blue-400 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full pointer-events-none transition-all group-hover:scale-125" />
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal Tezlik</span>
              <Gauge className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-4xl sm:text-5xl font-black text-white mt-3 flex items-baseline gap-1">
              <span>{counter.speed}</span>
              <span className="text-lg font-bold text-blue-400">km/h</span>
            </div>
            <div className="text-xs text-blue-400 font-mono mt-1">Elektron cheklovsiz</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full w-[98%]" />
            </div>
          </div>

          {/* Stat 4 */}
          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 relative overflow-hidden group hover:border-blue-400 transition-all">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full pointer-events-none transition-all group-hover:scale-125" />
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>AWD Intellekt</span>
              <ShieldCheck className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-4xl sm:text-5xl font-black text-white mt-3 flex items-baseline gap-1">
              <span>AWD</span>
              <span className="text-lg font-bold text-blue-400">4x4</span>
            </div>
            <div className="text-xs text-cyan-400 font-mono mt-1">Dinamik moment taqsimoti</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-400 to-cyan-300 h-full w-[100%]" />
            </div>
          </div>
        </div>

        {/* Detailed Technology Exploration Tabs */}
        <div className="glass-panel rounded-3xl border border-blue-500/20 p-6 sm:p-10">
          {/* Navigation Pill tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-6 mb-8">
            {[
              { id: 'powertrain', label: 'Quvvat Agregati' },
              { id: 'aero', label: 'Aerodinamika' },
              { id: 'chassis', label: 'Moslashuvchan Shassi' },
              { id: 'intelligent', label: 'Raqamli Intellekt' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(22,119,255,0.6)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-block px-3 py-1 rounded-lg bg-blue-600/20 text-cyan-300 text-xs font-mono font-semibold mb-3 border border-blue-500/30">
                {tabContents[activeTab].metric}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {tabContents[activeTab].title}
              </h3>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                {tabContents[activeTab].desc}
              </p>

              <div className="mt-6 space-y-3">
                {tabContents[activeTab].highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-blue-500/30 h-72 sm:h-80 group">
              <img
                src={
                  activeTab === 'powertrain'
                    ? 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=85'
                    : activeTab === 'aero'
                    ? 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85'
                    : activeTab === 'chassis'
                    ? 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85'
                    : 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1000&q=85'
                }
                alt="Engineering Visual"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-cyan-300">
                <span>GERMAN HIGH-PRECISION</span>
                <span>DRIVE-X LABS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
