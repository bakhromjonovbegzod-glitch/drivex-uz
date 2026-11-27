import React, { useState } from 'react';
import { Car } from '../data/cars';
import { X, Check, Gauge, Zap, Compass, Shield, ArrowRight, Phone, MessageSquare, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CarDetailsModalProps {
  car: Car | null;
  onClose: () => void;
  onOpenContactWithCar: (carName: string) => void;
}

export const CarDetailsModal: React.FC<CarDetailsModalProps> = ({
  car,
  onClose,
  onOpenContactWithCar,
}) => {
  if (!car) return null;

  const [activeTab, setActiveTab] = useState<'exterior' | 'interior' | 'specs'>('exterior');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [orderSent, setOrderSent] = useState(false);

  const currentGallery = activeTab === 'interior' ? car.interiorGallery : car.gallery;

  const handleOrderClick = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#1677FF', '#00d2ff', '#ffffff'],
    });
    setOrderSent(true);
    setTimeout(() => {
      onOpenContactWithCar(car.name);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-[#070b16] border border-blue-500/30 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(22,119,255,0.25)] my-auto max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.01]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <div>
              <span className="text-[10px] font-mono uppercase text-blue-400 tracking-widest block">
                {car.badge || 'EXCLUSIVE EDITION'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">{car.name}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full glass-panel border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8">
          {/* Main Visual Showcase with Tabs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 glass-panel p-1 rounded-xl border border-blue-500/20">
                <button
                  onClick={() => {
                    setActiveTab('exterior');
                    setActiveImageIndex(0);
                  }}
                  className={`px-4 py-1.5 text-xs font-bold uppercase rounded-lg transition-all ${
                    activeTab === 'exterior'
                      ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(22,119,255,0.5)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Eksteryer Galereyasi
                </button>
                <button
                  onClick={() => {
                    setActiveTab('interior');
                    setActiveImageIndex(0);
                  }}
                  className={`px-4 py-1.5 text-xs font-bold uppercase rounded-lg transition-all ${
                    activeTab === 'interior'
                      ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(22,119,255,0.5)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Interyer & Salon
                </button>
              </div>

              <div className="text-xs font-mono text-slate-400">
                Surat: {activeImageIndex + 1} / {currentGallery.length}
              </div>
            </div>

            {/* Big Active Image Display */}
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-blue-500/20 bg-black flex items-center justify-center group">
              <img
                src={currentGallery[activeImageIndex] || car.image}
                alt={car.name}
                className="w-full h-full object-cover transition-all duration-700 filter brightness-100"
              />

              {/* Prev / Next buttons */}
              {currentGallery.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : currentGallery.length - 1))
                    }
                    className="absolute left-3 p-2 rounded-full bg-black/60 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev < currentGallery.length - 1 ? prev + 1 : 0))
                    }
                    className="absolute right-3 p-2 rounded-full bg-black/60 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {currentGallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-16 w-24 flex-shrink-0 rounded-xl overflow-hidden border transition-all ${
                    activeImageIndex === idx ? 'border-blue-500 ring-2 ring-blue-500/50' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="glass-panel p-4 rounded-xl border border-blue-500/20 text-center">
              <div className="text-[10px] font-mono uppercase text-slate-400">Dvigatel Quvvati</div>
              <div className="text-2xl font-black text-white mt-1">{car.horsepower} HP</div>
              <div className="text-[10px] text-blue-400 font-mono">Yuqori dinamika</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-blue-500/20 text-center">
              <div className="text-[10px] font-mono uppercase text-slate-400">0–100 km/h</div>
              <div className="text-2xl font-black text-cyan-400 mt-1">{car.acceleration}s</div>
              <div className="text-[10px] text-cyan-400/80 font-mono">Tezlanish vaqti</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-blue-500/20 text-center">
              <div className="text-[10px] font-mono uppercase text-slate-400">Maksimal Tezlik</div>
              <div className="text-2xl font-black text-white mt-1">{car.topSpeed} km/h</div>
              <div className="text-[10px] text-blue-400 font-mono">Cheklanmagan</div>
            </div>

            <div className="glass-panel p-4 rounded-xl border border-blue-500/20 text-center">
              <div className="text-[10px] font-mono uppercase text-slate-400">Kafolat Muddati</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">4 Yil</div>
              <div className="text-[10px] text-slate-400 font-mono">Drive-X Rasmiy</div>
            </div>
          </div>

          {/* Description & Detailed Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-mono uppercase tracking-wider text-blue-400 font-semibold mb-2">
                Avtomobil Tavsifi
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {car.description}
              </p>

              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mt-6 mb-3">
                Maxsus Xususiyatlar va Opsiyalar:
              </h4>
              <ul className="space-y-2.5">
                {car.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                    <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Spec Table */}
            <div className="glass-panel p-5 rounded-2xl border border-blue-500/20 space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-white font-bold pb-2 border-b border-white/10">
                To'liq Texnik Parametrlar
              </h3>

              <div className="flex justify-between text-xs py-1.5 border-b border-white/5">
                <span className="text-slate-400">Dvigatel</span>
                <span className="text-white font-medium text-right">{car.engine}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-white/5">
                <span className="text-slate-400">Uzatma</span>
                <span className="text-white font-medium text-right">{car.transmission}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-white/5">
                <span className="text-slate-400">Privod</span>
                <span className="text-white font-medium text-right">{car.drivetrain}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-white/5">
                <span className="text-slate-400">Yoqilg'i Sarfi</span>
                <span className="text-white font-mono text-right">{car.fuelConsumption}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5">
                <span className="text-slate-400">Og'irligi</span>
                <span className="text-white font-mono text-right">{car.weight}</span>
              </div>

              {/* Price Banner */}
              <div className="mt-4 p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400">Tavsiya etilgan narx</div>
                  <div className="text-2xl font-black text-white">{car.formattedPrice}</div>
                </div>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-cyan-400/20 text-cyan-300 font-bold">
                  OMBORDA MAVJUD
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 border-t border-white/10 bg-white/[0.01] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-slate-400 text-xs">
            <Shield className="w-4 h-4 text-blue-400" />
            <span>Rasmiy kafolat, yetkazib berish va VIP xizmat ko'rsatish</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onOpenContactWithCar(car.name)}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl glass-panel border border-blue-500/30 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span>Savol berish</span>
            </button>

            <button
              onClick={handleOrderClick}
              disabled={orderSent}
              className="flex-1 sm:flex-none neon-blue-btn px-8 py-3 rounded-xl text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{orderSent ? 'Buyurtma yuborildi!' : 'Xarid Qilish / Bronlash'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
