import React, { useState, useEffect } from 'react';
import { Shield, Compass, Phone, SlidersHorizontal, Menu, X, ArrowUpRight } from 'lucide-react';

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
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Bosh Sahifa' },
    { id: 'cars', label: 'Avtomobillar' },
    { id: 'showroom', label: '3D Shourum' },
    { id: 'performance', label: 'Ko\'rsatkichlar' },
    { id: 'categories', label: 'Kategoriyalar' },
    { id: 'compare', label: 'Taqqoslash' },
    { id: 'about', label: 'Biz Haqimizda' },
    { id: 'contact', label: 'Aloqa' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#05070b]/90 backdrop-blur-xl border-b border-blue-500/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleLinkClick('hero')}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center border border-blue-400/40 shadow-[0_0_20px_rgba(22,119,255,0.5)] group-hover:shadow-[0_0_30px_rgba(0,210,255,0.8)] transition-all">
            <span className="text-white font-black text-lg tracking-tighter">X</span>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-widest text-white uppercase group-hover:text-blue-400 transition-colors">
              DRIVE<span className="text-blue-500">·X</span>
            </span>
            <span className="block text-[9px] font-mono tracking-widest text-blue-400 uppercase leading-none">
              Automotive Luxury
            </span>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full border border-blue-500/15">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-4 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-white bg-blue-600/80 shadow-[0_0_15px_rgba(22,119,255,0.6)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Comparison trigger pill */}
          <button
            onClick={onOpenCompare}
            className="relative flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white rounded-xl glass-panel border border-blue-500/30 hover:border-blue-400 hover:shadow-[0_0_20px_rgba(22,119,255,0.4)] transition-all"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
            <span>Taqqoslash</span>
            {compareCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-blue-600 text-[11px] font-bold flex items-center justify-center text-white shadow-sm">
                {compareCount}
              </span>
            )}
          </button>

          {/* Test Drive / Contact button */}
          <button
            onClick={() => handleLinkClick('contact')}
            className="neon-blue-btn flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white rounded-xl"
          >
            <span>Test-Drayv</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          {compareCount > 0 && (
            <button
              onClick={onOpenCompare}
              className="p-2 rounded-lg bg-blue-600/30 text-white relative border border-blue-500/40"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full text-[10px] flex items-center justify-center font-bold">
                {compareCount}
              </span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl glass-panel border border-blue-500/30 text-slate-200 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070b16]/98 backdrop-blur-2xl border-b border-blue-500/30 px-6 py-6 transition-all duration-300">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wider uppercase transition-all ${
                  activeSection === link.id
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(22,119,255,0.4)]'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  onOpenCompare();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-xl glass-panel border border-blue-500/40 text-center text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Avtomobillarni Taqqoslash ({compareCount})
              </button>

              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full py-3 rounded-xl neon-blue-btn text-center text-xs font-bold uppercase tracking-wider text-white"
              >
                Test-Drayvga Yozilish
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
