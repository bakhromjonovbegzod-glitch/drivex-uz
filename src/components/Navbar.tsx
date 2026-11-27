import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  onOpenCompare: () => void;
  compareCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  activeSection,
  onOpenCompare,
  compareCount,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Bosh sahifa' },
    { id: 'cars', label: 'Avtomobillar' },
    { id: 'categories', label: 'Toifalar' },
    { id: 'about', label: 'Biz haqimizda' },
    { id: 'contact', label: 'Aloqa' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#05070b]/95 backdrop-blur-md border-b border-blue-500/20 py-3 shadow-lg'
          : 'bg-[#05070b]/60 backdrop-blur-sm py-4 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brend logotipi */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="flex items-center gap-2.5 shrink-0 group text-left"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center border border-blue-400/40 shadow-[0_0_16px_rgba(22,119,255,0.45)]">
            <span className="text-white font-black text-lg leading-none">X</span>
          </div>
          <div className="leading-tight">
            <span className="text-lg sm:text-xl font-extrabold tracking-widest text-white uppercase group-hover:text-blue-400 transition-colors block">
              DRIVE<span className="text-blue-500">·X</span>
            </span>
            <span className="block text-[9px] font-mono tracking-widest text-blue-400 uppercase">
              Premial Avtomobillar
            </span>
          </div>
        </button>

        {/* Desktop navigatsiya */}
        <nav className="hidden lg:flex items-center gap-1 glass-panel px-2.5 py-1.5 rounded-full border border-blue-500/20">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-full whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-white bg-blue-600 shadow-[0_0_12px_rgba(22,119,255,0.5)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* O'ng taraf tugmalari */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCompare}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-white rounded-xl glass-panel border border-blue-500/30 hover:border-blue-400 transition-colors whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
            <span>Taqqoslash</span>
            {compareCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-blue-600 text-[11px] font-bold flex items-center justify-center text-white">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="neon-blue-btn flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white rounded-xl whitespace-nowrap"
          >
            <span>Test-drayv</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobil menyu tugmasi */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          {compareCount > 0 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="p-2 rounded-lg bg-blue-600/30 text-white relative border border-blue-500/40"
              aria-label="Taqqoslash"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full text-[10px] flex items-center justify-center font-bold">
                {compareCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl glass-panel border border-blue-500/30 text-slate-200 hover:text-white"
            aria-label="Menyu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil menyu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070b16]/98 border-b border-blue-500/30 px-5 py-5">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide uppercase transition-colors ${
                  activeSection === link.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onOpenCompare();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-xl glass-panel border border-blue-500/40 text-center text-xs font-bold uppercase tracking-wide text-blue-300 flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Avtomobillarni taqqoslash ({compareCount})
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full py-3 rounded-xl neon-blue-btn text-center text-xs font-bold uppercase tracking-wide text-white"
              >
                Test-drayvga yozilish
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
