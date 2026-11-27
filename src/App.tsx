import React, { useState, useEffect } from 'react';
import { CARS_DATA } from './data/cars';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCars } from './components/FeaturedCars';
import { CinematicShowcase } from './components/CinematicShowcase';
import { PerformanceSection } from './components/PerformanceSection';
import { CarCategories } from './components/CarCategories';
import { ComparisonSection } from './components/ComparisonSection';
import { CarDetailsModal } from './components/CarDetailsModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Sparkles, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [comparedCarIds, setComparedCarIds] = useState<string[]>(['bmw-m5-competition', 'mercedes-amg-gt']);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [preselectedContactCar, setPreselectedContactCar] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'cars', 'showroom', 'performance', 'categories', 'compare', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection((prev) => (prev !== sectionId ? sectionId : prev));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleCompare = (carId: string) => {
    if (comparedCarIds.includes(carId)) {
      setComparedCarIds(comparedCarIds.filter((id) => id !== carId));
    } else {
      if (comparedCarIds.length >= 3) {
        setComparedCarIds([...comparedCarIds.slice(1), carId]);
      } else {
        setComparedCarIds([...comparedCarIds, carId]);
      }
    }
  };

  const selectedCar = selectedCarId ? CARS_DATA.find((c) => c.id === selectedCarId) || null : null;

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 relative selection:bg-blue-600 selection:text-white">
      {/* Tezkor yuklanish ekrani */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-[#05070B] flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 border border-blue-400 flex items-center justify-center shadow-[0_0_30px_rgba(22,119,255,0.6)] mb-5">
            <span className="text-white text-3xl font-black">X</span>
          </div>
          <div className="text-xl font-black tracking-widest text-white uppercase">
            DRIVE<span className="text-blue-500">·X</span>
          </div>
          <div className="text-xs font-mono text-cyan-400 mt-2 uppercase tracking-[0.25em]">
            Tizim yuklanmoqda...
          </div>
        </div>
      )}

      {/* Yuqori menyu */}
      <Navbar
        onNavigate={handleNavigate}
        activeSection={activeSection}
        onOpenCompare={() => handleNavigate('compare')}
        compareCount={comparedCarIds.length}
      />

      {/* Bosh sahifa (Hero) */}
      <Hero
        onExploreCars={() => handleNavigate('cars')}
        onDiscoverMore={() => handleNavigate('showroom')}
        onOpenDetails={(carId) => setSelectedCarId(carId)}
      />

      {/* Tanlangan avtomobillar */}
      <FeaturedCars
        cars={CARS_DATA}
        onSelectCar={(carId) => setSelectedCarId(carId)}
        onToggleCompare={handleToggleCompare}
        comparedCarIds={comparedCarIds}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Kinematik Ko'rgazma (3D o'rniga yengil va tez bo'lim) */}
      <section id="showroom" className="py-24 bg-[#05070B] relative overflow-hidden border-t border-blue-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Interaktiv Ko'rgazma
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
                Kinematik <span className="text-blue-500">Shourum</span>
              </h2>
              <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-xl">
                Eng sara modellarni yaqindan ko'zdan kechiring, yoritish muhitini almashtiring va asosiy ko'rsatkichlarni solishtiring.
              </p>
            </div>
          </div>

          <CinematicShowcase
            cars={CARS_DATA}
            onSelectCar={(carId) => setSelectedCarId(carId)}
          />
        </div>
      </section>

      {/* Dinamika va quvvat */}
      <PerformanceSection />

      {/* Avtomobil toifalari */}
      <CarCategories
        onSelectCategory={(categoryId) => {
          setSelectedCategory(categoryId);
          handleNavigate('cars');
        }}
      />

      {/* Taqqoslash */}
      <ComparisonSection
        cars={CARS_DATA}
        selectedCarIds={comparedCarIds}
        onToggleCar={handleToggleCompare}
        onSelectCar={(carId) => setSelectedCarId(carId)}
      />

      {/* Biz haqimizda */}
      <AboutSection />

      {/* Aloqa */}
      <ContactSection
        cars={CARS_DATA}
        preselectedCar={preselectedContactCar}
      />

      {/* Pastki qism */}
      <Footer onNavigate={handleNavigate} />

      {/* Avtomobil tafsilotlari oynasi */}
      <CarDetailsModal
        car={selectedCar}
        onClose={() => setSelectedCarId(null)}
        onOpenContactWithCar={(carName) => {
          setPreselectedContactCar(carName);
          handleNavigate('contact');
        }}
      />

      {/* Pastki o'ng taqqoslash tugmasi */}
      {comparedCarIds.length > 0 && activeSection !== 'compare' && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            type="button"
            onClick={() => handleNavigate('compare')}
            className="flex items-center gap-3 px-5 py-3 rounded-2xl glass-panel border border-blue-500/50 shadow-lg text-white hover:scale-105 transition-transform group"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              {comparedCarIds.length}
            </div>
            <div className="text-left">
              <div className="text-[10px] font-mono uppercase text-slate-400">Taqqoslash</div>
              <div className="text-xs font-bold text-blue-300 group-hover:text-white">
                Solishtirishni ko'rish
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-blue-400" />
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
