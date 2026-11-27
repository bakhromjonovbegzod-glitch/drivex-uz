import React, { useState } from 'react';
import { Car } from '../data/cars';
import { X, Plus, SlidersHorizontal, Check, ArrowRight, Gauge, Zap, Compass, Fuel, Scale } from 'lucide-react';

interface ComparisonSectionProps {
  cars: Car[];
  selectedCarIds: string[];
  onToggleCar: (carId: string) => void;
  onSelectCar: (carId: string) => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  cars,
  selectedCarIds,
  onToggleCar,
  onSelectCar,
}) => {
  const [selectorOpenIndex, setSelectorOpenIndex] = useState<number | null>(null);

  // If no cars selected yet, pre-fill with first 2
  const effectiveCarIds = selectedCarIds.length > 0
    ? selectedCarIds
    : [cars[0].id, cars[3].id];

  const comparedCars = effectiveCarIds
    .map((id) => cars.find((c) => c.id === id))
    .filter(Boolean) as Car[];

  // Find max values to highlight winners
  const maxHp = Math.max(...comparedCars.map((c) => c.horsepower));
  const minAccel = Math.min(...comparedCars.map((c) => c.acceleration));
  const maxSpeed = Math.max(...comparedCars.map((c) => c.topSpeed));

  return (
    <section id="compare" className="relative py-28 bg-[#060a14] overflow-hidden border-t border-blue-500/10">
      {/* Background Neon ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-blue-400 font-mono text-xs uppercase tracking-widest mb-3">
            <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
            Boshma-Bosh Solishtirish
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Texnik <span className="text-blue-500">Taqqoslash</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            O'zingizga ma'qul 2 yoki 3 ta superkarni tanlang va ularning quvvati, tezlanishi va xususiyatlarini real vaqt rejimida taqqoslang.
          </p>
        </div>

        {/* Selected Cars Cards Bar (Up to 3 cars) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[0, 1, 2].map((slotIndex) => {
            const car = comparedCars[slotIndex];

            if (car) {
              return (
                <div
                  key={car.id}
                  className="glass-panel p-5 rounded-2xl border border-blue-500/30 relative flex flex-col justify-between group hover:border-blue-400 transition-all"
                >
                  <button
                    onClick={() => onToggleCar(car.id)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors z-10 border border-white/10"
                    title="O'chirish"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="h-40 w-full overflow-hidden rounded-xl mb-4 bg-gradient-to-b from-[#0e162d] to-transparent flex items-center justify-center">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div>
                    <div className="text-[11px] font-mono uppercase text-blue-400 font-semibold">{car.categoryLabel}</div>
                    <h4 className="text-lg font-bold text-white mt-0.5">{car.name}</h4>
                    <div className="text-lg font-extrabold text-blue-400 mt-1">{car.formattedPrice}</div>
                  </div>

                  <button
                    onClick={() => onSelectCar(car.id)}
                    className="mt-4 w-full py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all border border-blue-500/30"
                  >
                    To'liq ma'lumot
                  </button>
                </div>
              );
            }

            return (
              <div
                key={slotIndex}
                onClick={() => setSelectorOpenIndex(slotIndex)}
                className="h-80 rounded-2xl border-2 border-dashed border-blue-500/25 hover:border-blue-400/60 p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all bg-white/[0.01] hover:bg-blue-950/20 group"
              >
                <div className="w-12 h-12 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform mb-3">
                  <Plus className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider">Avtomobil Qo'shish</div>
                <div className="text-xs text-slate-400 mt-1">Uchinchi avtomobilni tanlab solishtiring</div>
              </div>
            );
          })}
        </div>

        {/* Modal/Dropdown for selecting a car to add */}
        {selectorOpenIndex !== null && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#0a1020] border border-blue-500/40 rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Solishtirish uchun avtomobil tanlang</h3>
                <button
                  onClick={() => setSelectorOpenIndex(null)}
                  className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cars.map((car) => {
                  const isSelected = effectiveCarIds.includes(car.id);
                  return (
                    <div
                      key={car.id}
                      onClick={() => {
                        if (!isSelected) {
                          onToggleCar(car.id);
                        }
                        setSelectorOpenIndex(null);
                      }}
                      className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-950/40 opacity-60 pointer-events-none'
                          : 'border-white/10 hover:border-blue-400 hover:bg-white/5'
                      }`}
                    >
                      <img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
                      <div>
                        <div className="text-xs font-bold text-white">{car.name}</div>
                        <div className="text-[11px] text-blue-400 font-mono">{car.formattedPrice} • {car.horsepower} o.k.</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Comparison Data Table */}
        <div className="glass-panel rounded-3xl border border-blue-500/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="p-4 sm:p-5 text-xs font-mono uppercase tracking-wider text-slate-400 w-1/4">
                    Parametr / Model
                  </th>
                  {comparedCars.map((car) => (
                    <th key={car.id} className="p-4 sm:p-5 text-sm font-bold text-white uppercase">
                      {car.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {/* Price */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Boshlang'ich Narx
                  </td>
                  {comparedCars.map((car) => (
                    <td key={car.id} className="p-4 sm:p-5 font-black text-white text-base">
                      {car.formattedPrice}
                    </td>
                  ))}
                </tr>

                {/* Horsepower */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400 flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-blue-400" />
                    Dvigatel Quvvati (o.k.)
                  </td>
                  {comparedCars.map((car) => {
                    const isBest = car.horsepower === maxHp && comparedCars.length > 1;
                    return (
                      <td key={car.id} className="p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${isBest ? 'text-blue-400 text-lg' : 'text-white'}`}>
                            {car.horsepower} o.k.
                          </span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-cyan-300 border border-blue-500/40">
                              Eng kuchli
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* 0-100 Acceleration */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    0–100 km/h Tezlanish
                  </td>
                  {comparedCars.map((car) => {
                    const isBest = car.acceleration === minAccel && comparedCars.length > 1;
                    return (
                      <td key={car.id} className="p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${isBest ? 'text-cyan-400 text-lg' : 'text-white'}`}>
                            {car.acceleration} soniya
                          </span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                              Eng tez
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Top Speed */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-blue-400" />
                    Maksimal Tezlik
                  </td>
                  {comparedCars.map((car) => {
                    const isBest = car.topSpeed === maxSpeed && comparedCars.length > 1;
                    return (
                      <td key={car.id} className="p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${isBest ? 'text-blue-400 text-lg' : 'text-white'}`}>
                            {car.topSpeed} km/h
                          </span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/40">
                              Maksimal
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Engine */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400">Dvigatel Turi</td>
                  {comparedCars.map((car) => (
                    <td key={car.id} className="p-4 sm:p-5 text-slate-200">
                      {car.engine}
                    </td>
                  ))}
                </tr>

                {/* Transmission */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400">Uzatish Qutisi</td>
                  {comparedCars.map((car) => (
                    <td key={car.id} className="p-4 sm:p-5 text-slate-200">
                      {car.transmission}
                    </td>
                  ))}
                </tr>

                {/* Drivetrain */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400">Privod (Tortuvchi o'q)</td>
                  {comparedCars.map((car) => (
                    <td key={car.id} className="p-4 sm:p-5 text-slate-200">
                      {car.drivetrain}
                    </td>
                  ))}
                </tr>

                {/* Fuel Consumption */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400 flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-blue-400" />
                    Yoqilg'i Sarfi
                  </td>
                  {comparedCars.map((car) => (
                    <td key={car.id} className="p-4 sm:p-5 text-slate-200 font-mono">
                      {car.fuelConsumption}
                    </td>
                  ))}
                </tr>

                {/* Weight */}
                <tr>
                  <td className="p-4 sm:p-5 font-mono text-xs text-slate-400 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-slate-400" />
                    Vazni
                  </td>
                  {comparedCars.map((car) => (
                    <td key={car.id} className="p-4 sm:p-5 text-slate-300 font-mono">
                      {car.weight}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
