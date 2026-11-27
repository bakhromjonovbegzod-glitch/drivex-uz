import React, { useState } from 'react';
import type { Car } from '../data/cars';
import { Send, Phone, MessageCircle, CheckCircle2, Clock, MapPin, Sparkles, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  cars: Car[];
  preselectedCar?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  cars,
  preselectedCar = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    selectedCar: preselectedCar || (cars[0]?.name ?? ''),
    serviceType: 'test-drive',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#1677FF', '#00d2ff', '#ffffff'],
      });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#060913] overflow-hidden border-t border-blue-500/10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Bog'lanish & Konsultatsiya
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
              ORZUYINGIZDAGI AVTO <span className="text-blue-500">KUTMOQDA</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Test-drayv buyurtma qiling, individual konfiguratsiyani hisoblang yoki shou-rumimizga tashrif buyuring. Shaxsiy konsul'tantimiz 15 daqiqa ichida aloqaga chiqadi.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 glass-panel p-4 rounded-2xl border border-blue-500/20">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400">Ishonch telefoni</div>
                  <div className="text-base font-bold text-white">+998 71 200 00 99</div>
                </div>
              </div>

              <div className="flex items-center gap-4 glass-panel p-4 rounded-2xl border border-blue-500/20">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-cyan-400 flex items-center justify-center border border-blue-500/30">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400">Ish vaqti</div>
                  <div className="text-sm font-bold text-white">Har kuni 09:00 dan 21:00 gacha</div>
                </div>
              </div>

              <div className="flex items-center gap-4 glass-panel p-4 rounded-2xl border border-blue-500/20">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400">Markaziy Shourum</div>
                  <div className="text-sm font-bold text-white">Toshkent sh., Amir Temur shox ko'chasi, 120</div>
                </div>
              </div>
            </div>

            {/* Social Direct Buttons (Telegram, Instagram) */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#229ED9]/20 hover:bg-[#229ED9] text-[#229ED9] hover:text-white border border-[#229ED9]/40 text-xs font-bold uppercase tracking-wider transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Telegram Kanal</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 hover:from-pink-500 hover:to-purple-500 text-pink-300 hover:text-white border border-pink-500/40 text-xs font-bold uppercase tracking-wider transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-blue-500/30 relative">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white uppercase">Arizangiz qabul qilindi!</h3>
                  <p className="text-slate-300 max-w-md mx-auto text-sm">
                    Rahmat, <span className="text-blue-400 font-semibold">{formData.name}</span>. Mutaxassisimiz tez orada siz bilan bog'lanib, test-drayv vaqti yoki avtomobil tafsilotlarini kelishib oladi.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-blue-600/30 text-blue-300 border border-blue-500/40 text-xs font-bold uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Yangi so'rov yuborish
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-white/10 pb-4 mb-6">
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight">Test-Drayv yoki Bronlash</h3>
                    <p className="text-xs text-slate-400 mt-1">Quyidagi ma'lumotlarni to'ldiring, menejerimiz sizga mos vaqtni belgilaydi.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                        Ismingiz *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Masalan: Sardor Aliyev"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                        Telefon Raqamingiz *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+998 90 123 45 67"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                        Avtomobil Modelini Tanlang
                      </label>
                      <select
                        value={formData.selectedCar}
                        onChange={(e) => setFormData({ ...formData, selectedCar: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a1020] border border-white/10 focus:border-blue-500 text-white text-sm outline-none transition-all"
                      >
                        {cars.map((c) => (
                          <option key={c.id} value={c.name} className="bg-[#0a1020] text-white">
                            {c.name} ({c.formattedPrice})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                        Xizmat Turi
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a1020] border border-white/10 focus:border-blue-500 text-white text-sm outline-none transition-all"
                      >
                        <option value="test-drive" className="bg-[#0a1020]">Shaxsiy test-drayv</option>
                        <option value="buy" className="bg-[#0a1020]">Xarid / Buyurtma qilish</option>
                        <option value="trade-in" className="bg-[#0a1020]">Almashtirish (Trade-In)</option>
                        <option value="custom" className="bg-[#0a1020]">Individual tyuning / Rang tanlash</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Qo'shimcha Izoh yoki Savol
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Qulay vaqt, rang yoki boshqa xohishlaringizni yozib qoldiring..."
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full neon-blue-btn py-4 rounded-xl text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(22,119,255,0.4)]"
                  >
                    {loading ? (
                      <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Ariza Yuborish</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
