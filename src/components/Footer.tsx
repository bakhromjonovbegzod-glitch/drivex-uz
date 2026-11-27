import React from 'react';
import { ChevronUp, Send, Share2, Globe, MessageSquare } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030508] border-t border-blue-500/15 pt-16 pb-12 overflow-hidden text-slate-400">
      {/* Subtle Blue ambient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('hero')}>
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center border border-blue-400/40 shadow-[0_0_20px_rgba(22,119,255,0.4)]">
                <span className="text-white font-black text-sm">X</span>
              </div>
              <span className="text-xl font-black tracking-widest text-white uppercase">
                DRIVE<span className="text-blue-500">·X</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              DRIVE X – zamonaviy avtomobil industriyasining eng yuqori cho'qqisi. Biz yuqori tezlik, muhandislik mukammalligi va hashamatni o'zida mujassam etgan transport vositalarini taqdim etamiz.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl glass-panel border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-blue-400 transition-all"
                title="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl glass-panel border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-blue-400 transition-all"
                title="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl glass-panel border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-blue-400 transition-all"
                title="YouTube"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl glass-panel border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-blue-400 transition-all"
                title="X Community"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">Navigatsiya</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-blue-400 transition-colors">
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('cars')} className="hover:text-blue-400 transition-colors">
                  Avtomobillar katalogi
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('showroom')} className="hover:text-blue-400 transition-colors">
                  Kinematik ko'rgazma
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('performance')} className="hover:text-blue-400 transition-colors">
                  Muhandislik va Quvvat
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('compare')} className="hover:text-blue-400 transition-colors">
                  Taqqoslash stoli
                </button>
              </li>
            </ul>
          </div>

          {/* Modellar */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">Modellar</h4>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => onNavigate('cars')} className="hover:text-blue-400 transition-colors">BMW M5 & M4 Competition</button></li>
              <li><button type="button" onClick={() => onNavigate('cars')} className="hover:text-blue-400 transition-colors">Mercedes-Benz AMG GT</button></li>
              <li><button type="button" onClick={() => onNavigate('cars')} className="hover:text-blue-400 transition-colors">Porsche 911 Turbo S</button></li>
              <li><button type="button" onClick={() => onNavigate('cars')} className="hover:text-blue-400 transition-colors">Lamborghini Huracán & Urus</button></li>
              <li><button type="button" onClick={() => onNavigate('cars')} className="hover:text-blue-400 transition-colors">Audi RS7 Sportback</button></li>
            </ul>
          </div>

          {/* Mijozlarga Xizmat */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">Mijozlarga xizmat</h4>
            <ul className="space-y-2 text-xs">
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-blue-400 transition-colors">VIP Test-drayv buyurtmasi</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-blue-400 transition-colors">Individual buyurtma va import</button></li>
              <li><button type="button" onClick={() => onNavigate('about')} className="hover:text-blue-400 transition-colors">Kafolat va servis ta'minoti</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-blue-400 transition-colors">Kredit va lizing dasturlari</button></li>
            </ul>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span>© 2026 DRIVE X AVTOMOBIL GURUHI. Barcha huquqlar himoyalangan.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel border border-blue-500/20 text-slate-300 hover:text-white hover:border-blue-400 transition-all text-[11px] font-mono uppercase"
          >
            <span>Tepaga qaytish</span>
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
