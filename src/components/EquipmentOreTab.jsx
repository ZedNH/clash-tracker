import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { HERO_EQUIPMENT, calculateOreCost } from '../data/equipmentAndItems';
import { getHeroImageByName, getEquipmentImage, getResourceImage } from '../utils/cocImages';

const HEROES = ['All', 'Barbarian King', 'Archer Queen', 'Grand Warden', 'Royal Champion', 'Minion Prince', 'Dragon Duke'];

export default function EquipmentOreTab({ equipmentState, onUpdateEquipment, onOpenItem }) {
  const [selectedHero, setSelectedHero] = useState('All');

  const totals = useMemo(() => {
    let shiny = 0;
    let glowy = 0;
    let starry = 0;
    for (const eq of HERO_EQUIPMENT) {
      const st = equipmentState[eq.id] || { current: 1, target: 1 };
      const c = calculateOreCost(eq.rarity, st.current, st.target);
      shiny += c.shiny;
      glowy += c.glowy;
      starry += c.starry;
    }
    return { shiny, glowy, starry };
  }, [equipmentState]);

  const items = useMemo(() => {
    if (selectedHero === 'All') return HERO_EQUIPMENT;
    return HERO_EQUIPMENT.filter((e) => e.hero === selectedHero);
  }, [selectedHero]);

  const handleSetRecommended = () => {
    for (const eq of HERO_EQUIPMENT) {
      if (eq.tier === 'S') {
        const curr = equipmentState[eq.id]?.current ?? 1;
        onUpdateEquipment(eq.id, curr, Math.max(curr, eq.sweetSpot));
      }
    }
  };

  const handleReset = () => {
    for (const eq of HERO_EQUIPMENT) {
      const curr = equipmentState[eq.id]?.current ?? 1;
      onUpdateEquipment(eq.id, curr, curr);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Ore Totals */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Hero Equipment & Ore Calculator</h2>
          <p className="text-xs text-slate-500 mt-0.5">Tap any equipment card to open full view & edit levels.</p>
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={handleSetRecommended}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              Auto-Plan Best Equipment
            </button>
            <button
              onClick={handleReset}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:min-w-[350px]">
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-2.5 sm:p-3 flex items-center gap-2">
            <img src={getResourceImage('Shiny')} alt="Shiny" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-sky-700">Shiny</div>
              <div className="text-xs sm:text-base font-extrabold text-slate-900 truncate">{totals.shiny.toLocaleString()}</div>
            </div>
          </div>

          <div className="bg-fuchsia-50 border border-fuchsia-200 rounded-xl p-2.5 sm:p-3 flex items-center gap-2">
            <img src={getResourceImage('Glowy')} alt="Glowy" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-fuchsia-700">Glowy</div>
              <div className="text-xs sm:text-base font-extrabold text-slate-900 truncate">{totals.glowy.toLocaleString()}</div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 sm:p-3 flex items-center gap-2">
            <img src={getResourceImage('Starry')} alt="Starry" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-amber-700">Starry</div>
              <div className="text-xs sm:text-base font-extrabold text-slate-900 truncate">{totals.starry.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Filter Strip (All 6 Heroes!) */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {HEROES.map((hero) => {
          const active = selectedHero === hero;
          return (
            <button
              key={hero}
              onClick={() => setSelectedHero(hero)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 cursor-pointer transition ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {hero !== 'All' && (
                <img src={getHeroImageByName(hero)} alt={hero} className="w-5 h-5 object-contain" />
              )}
              <span>{hero}</span>
            </button>
          );
        })}
      </div>

      {/* Clickable Equipment Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5">
        {items.map((eq) => {
          const maxCap = eq.rarity === 'Epic' ? 27 : 18;
          const st = equipmentState[eq.id] || { current: 1, target: 1 };
          const cost = calculateOreCost(eq.rarity, st.current, st.target);

          return (
            <button
              key={eq.id}
              type="button"
              onClick={() => onOpenItem({ type: 'equipment', id: eq.id })}
              className="text-left bg-white border border-slate-200 hover:border-amber-400 active:scale-[0.99] rounded-2xl p-3 sm:p-4 flex flex-col justify-between gap-2.5 shadow-2xs transition cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2.5 sm:gap-3">
                <div
                  className={`w-14 h-14 rounded-xl border flex items-center justify-center p-1.5 shrink-0 ${
                    eq.rarity === 'Epic' ? 'bg-purple-50 border-purple-200' : 'bg-sky-50 border-sky-200'
                  }`}
                >
                  <img src={getEquipmentImage(eq.id)} alt={eq.name} className="w-full h-full object-contain" />
                </div>

                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
                    <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{eq.name}</h3>
                    {eq.tier === 'S' && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">
                        Best
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Lv {st.current} → <strong className="text-amber-600">Lv {st.target}</strong> / {maxCap}
                  </div>
                </div>
              </div>

              <div className="w-full pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <img src={getResourceImage('Shiny')} alt="" className="w-3.5 h-3.5" /> {cost.shiny}
                </span>
                <span className="inline-flex items-center gap-1">
                  <img src={getResourceImage('Glowy')} alt="" className="w-3.5 h-3.5" /> {cost.glowy}
                </span>
                <span className="inline-flex items-center gap-1">
                  <img src={getResourceImage('Starry')} alt="" className="w-3.5 h-3.5" /> {cost.starry}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
