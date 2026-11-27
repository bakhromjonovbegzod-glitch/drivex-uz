import React, { useState } from 'react';
import { Gauge, Zap, Flame, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';

export const PerformanceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'aero' | 'powertrain' | 'chassis' | 'intelligent'>('powertrain');

  const tabContents = {
    powertrain: {
      title: 'V8 Biturbo va 800V Gibrid Arxitektura',
      desc: 'Avtomobil sanoatining eng ilg\'or quvvat agregati. Ikkita turbokompressor va elektron yordamchi dvigatel orqali zudlik bilan 850+ ot kuchi va 1050 Nm aylanma moment hosil qilinadi.',
      highlights: [
        'Maksimal aylanma moment 1,800 ayl/daq dan boshlab to\'liq mavjud',
        'Titanium klapanlar va quruq karter moylash tizimi',
        '8-bosqichli poyga robot uzatmasi (0.08 soniyada uzatish)',
      ],
      metric: '850+ o.k. Quvvat',
    },
    aero: {
      title: 'Faol Aerodinamika va Havo Oqimi',
      desc: 'Old bamper havo qopqoqlari va orqa faol diffuzor tezlikka qarab o\'z holatini o\'zgartiradi. 300 km/soat tezlikda 480 kg dan ortiq pastga bosuvchi kuch yaratadi.',
      highlights: [
        'Elektron boshqariladigan faol orqa qanot',
        'G\'ildirak arkalaridagi ventilyatsiya yo\'llari',
        'Cx 0.24 past aerodinamik qarshilik koeffitsienti',
      ],
      metric: '480 KG Bosim kuchi',
    },
    chassis: {
      title: 'Moslashuvchan Sport Shassi',
      desc: 'Har bir amortizator soniyasiga 500 marta yo\'l qoplamasini tahlil qiladi va qattiqlikni moslashtiradi. To\'rt g\'ildirakni burish texnologiyasi bilan burilishlarda tengsiz chaqqonlik.',
      highlights: [
        'Karbon-keramik tormoz disklari (420 mm old)',
        '4 g\'ildirakli faol rul boshqaruvi',
        'Elektron cheklangan sirpanishli differensial',
      ],
      metric: '500 Hz Tahlil',
    },
    intelligent: {
      title: 'Intellektual Boshqaruv va Telemetriya',
      desc: 'Real vaqt rejimida trek traektoriyasini, tormozlash nuqtalarini va tortish kuchini hisoblovchi DRIVE X sun\'iy intellektli telemetriya moduli.',
      highlights: [
        '10-bosqichli tortish nazorati tizimi',
        'Optik yo\'l holatini tahlil qiluvchi datchiklar',
        'Smartfon orqali to\'liq telemetriya va video tahlili',
      ],
      metric: '10 Rejimli sozlash',
    },
  };

  return (
    <section id="performance" className="relative py-24 bg-[#070c18] overflow-hidden border-y border-blue-500/10">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Sarlavha */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            Yuqori Muhandislik San'ati
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            MUKAMMAL <span className="text-blue-500">DINAMIKA</span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base">
            Har bir detal faqat bitta maqsad yo\'lida charxlangan: murosasiz tezlik, mutlaq barqarorlik va yurakni junbishga keltiruvchi haydash zavqi.
          </p>
        </div>

        {/* 4 ta ko'rsatkich kartasi */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30">
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal quvvat</span>
              <Flame className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white mt-3">
              850<span className="text-blue-400">+ o.k.</span>
            </div>
            <div className="text-xs text-blue-400 font-mono mt-1">V8 TwinPower Gibrid</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full w-[95%]" />
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30">
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>0–100 km/soat</span>
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white mt-3">
              3.2 <span className="text-lg text-cyan-400">soniya</span>
            </div>
            <div className="text-xs text-cyan-400 font-mono mt-1">Tezkor start tizimi</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[90%]" />
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30">
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>Maksimal tezlik</span>
              <Gauge className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white mt-3">
              330 <span className="text-lg text-blue-400">km/s</span>
            </div>
            <div className="text-xs text-blue-400 font-mono mt-1">Cheklovsiz rejim</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full w-[98%]" />
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30">
            <div className="text-xs font-mono uppercase text-slate-400 flex items-center justify-between">
              <span>To'liq uzatma</span>
              <ShieldCheck className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white mt-3">
              AWD <span className="text-lg text-blue-400">4x4</span>
            </div>
            <div className="text-xs text-cyan-400 font-mono mt-1">Dinamik moment taqsimoti</div>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-400 to-cyan-300 h-full w-full" />
            </div>
          </div>
        </div>

        {/* Texnologiya bo'limlari */}
        <div className="glass-panel rounded-3xl border border-blue-500/20 p-6 sm:p-10">
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-6 mb-8">
            {[
              { id: 'powertrain', label: 'Quvvat agregati' },
              { id: 'aero', label: 'Aerodinamika' },
              { id: 'chassis', label: 'Moslashuvchan shassi' },
              { id: 'intelligent', label: 'Raqamli intellekt' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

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
                    <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-blue-500/30 h-64 sm:h-80 group">
              <img
                src={
                  activeTab === 'powertrain'
                    ? 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80'
                    : activeTab === 'aero'
                    ? 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80'
                    : activeTab === 'chassis'
                    ? 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80'
                    : 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1000&q=80'
                }
                alt="Muhandislik texnologiyasi"
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-cyan-300">
                <span>YUQORI ANIQLIKDAGI MUHANDISLIK</span>
                <span>DRIVE-X LAB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
