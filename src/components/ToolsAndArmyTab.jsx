import React, { useState, useMemo } from 'react';
import { RotateCcw, Info } from 'lucide-react';
import { TOWN_HALLS, COC_ENTITIES } from '../data/cocData';
import { getEntityImage, getResourceImage } from '../utils/cocImages';

export default function ToolsAndArmyTab({ villageTH, builders, onOpenItem }) {
  const thInfo = TOWN_HALLS[villageTH - 1] || TOWN_HALLS[17];

  const [troopCounts, setTroopCounts] = useState({ root_rider: 6, valkyrie: 10, healer: 4, headhunter: 2 });
  const [spellCounts, setSpellCounts] = useState({ rage_spell: 2, freeze_spell: 3, overgrowth_spell: 2 });

  const [upgradeDays, setUpgradeDays] = useState(11);
  const [activeBuilders, setActiveBuilders] = useState(builders || 5);

  const troops = useMemo(
    () => COC_ENTITIES.filter((e) => e.housing && (e.maxLvlByTH[villageTH - 1] || 0) > 0),
    [villageTH]
  );

  const spells = useMemo(
    () => COC_ENTITIES.filter((e) => e.spellSpace && (e.maxLvlByTH[villageTH - 1] || 0) > 0),
    [villageTH]
  );

  const usedCamp = troops.reduce((sum, t) => sum + (troopCounts[t.id] || 0) * t.housing, 0);
  const usedSpells = spells.reduce((sum, s) => sum + (spellCounts[s.id] || 0) * s.spellSpace, 0);

  const addTroop = (t) => {
    if (usedCamp + t.housing > thInfo.campSpace) return;
    setTroopCounts((p) => ({ ...p, [t.id]: (p[t.id] || 0) + 1 }));
  };

  const removeTroop = (id) => {
    setTroopCounts((p) => {
      const next = (p[id] || 0) - 1;
      if (next <= 0) {
        const copy = { ...p };
        delete copy[id];
        return copy;
      }
      return { ...p, [id]: next };
    });
  };

  const addSpell = (s) => {
    if (usedSpells + s.spellSpace > thInfo.spellSpace) return;
    setSpellCounts((p) => ({ ...p, [s.id]: (p[s.id] || 0) + 1 }));
  };

  const removeSpell = (id) => {
    setSpellCounts((p) => {
      const next = (p[id] || 0) - 1;
      if (next <= 0) {
        const copy = { ...p };
        delete copy[id];
        return copy;
      }
      return { ...p, [id]: next };
    });
  };

  const potionDaysSaved = Math.round(((4 * 9 * activeBuilders) / 24) * 10) / 10;
  const hammerBetter = upgradeDays >= potionDaysSaved;

  return (
    <div className="space-y-5">
      {/* Visual Army Builder */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">TH{villageTH} Visual Army Builder</h2>
            <p className="text-xs text-slate-500">Tap unit to add, or tap the ⓘ corner button to open full unit info.</p>
          </div>
          <button
            onClick={() => {
              setTroopCounts({});
              setSpellCounts({});
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear
          </button>
        </div>

        {/* Trained Army Tray */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Trained Troops</span>
              <span className="text-slate-900">{usedCamp} / {thInfo.campSpace}</span>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[52px] items-center">
              {troops.filter((t) => troopCounts[t.id] > 0).length === 0 ? (
                <span className="text-xs text-slate-400">Tap troops below to train...</span>
              ) : (
                troops
                  .filter((t) => troopCounts[t.id] > 0)
                  .map((t) => (
                    <button
                      key={t.id}
                      onClick={() => removeTroop(t.id)}
                      title="Tap to remove 1"
                      className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-xl bg-white border border-slate-300 hover:border-red-400 p-1.5 cursor-pointer"
                    >
                      <img src={getEntityImage(t.id, 1)} alt={t.name} className="w-full h-full object-contain" />
                      <span className="absolute -top-1.5 -right-1.5 px-1.5 rounded bg-slate-900 text-white text-[10px] font-extrabold">
                        ×{troopCounts[t.id]}
                      </span>
                    </button>
                  ))
              )}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Brewed Spells</span>
              <span className="text-slate-900">{usedSpells} / {thInfo.spellSpace}</span>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[52px] items-center">
              {spells.filter((s) => spellCounts[s.id] > 0).length === 0 ? (
                <span className="text-xs text-slate-400">Tap spells below to add...</span>
              ) : (
                spells
                  .filter((s) => spellCounts[s.id] > 0)
                  .map((s) => (
                    <button
                      key={s.id}
                      onClick={() => removeSpell(s.id)}
                      title="Tap to remove 1"
                      className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-xl bg-white border border-slate-300 hover:border-red-400 p-1.5 cursor-pointer"
                    >
                      <img src={getEntityImage(s.id, 1)} alt={s.name} className="w-full h-full object-contain" />
                      <span className="absolute -top-1.5 -right-1.5 px-1.5 rounded bg-indigo-600 text-white text-[10px] font-extrabold">
                        ×{spellCounts[s.id]}
                      </span>
                    </button>
                  ))
              )}
            </div>
          </div>
        </div>

        {/* Troop Grid */}
        <div>
          <div className="text-xs font-bold text-slate-500 mb-2">Tap Troop to Add</div>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-2">
            {troops.map((t) => {
              const disabled = usedCamp + t.housing > thInfo.campSpace;
              return (
                <div
                  key={t.id}
                  className="relative rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition"
                >
                  <button
                    type="button"
                    onClick={() => addTroop(t)}
                    disabled={disabled}
                    className="w-full flex flex-col items-center p-2 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <img src={getEntityImage(t.id, 1)} alt={t.name} className="w-10 h-10 object-contain" />
                    <span className="text-[11px] font-semibold text-slate-800 truncate w-full text-center mt-1">
                      {t.name}
                    </span>
                    <span className="text-[10px] text-slate-400">{t.housing}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenItem({ type: 'entity', id: t.id })}
                    className="absolute top-1 right-1 p-1 rounded-full text-slate-400 hover:text-slate-800 hover:bg-white cursor-pointer"
                    title={`Inspect ${t.name}`}
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Spell Grid */}
        {spells.length > 0 && (
          <div>
            <div className="text-xs font-bold text-slate-500 mb-2">Tap Spell to Add</div>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-2">
              {spells.map((s) => {
                const disabled = usedSpells + s.spellSpace > thInfo.spellSpace;
                return (
                  <div
                    key={s.id}
                    className="relative rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 transition"
                  >
                    <button
                      type="button"
                      onClick={() => addSpell(s)}
                      disabled={disabled}
                      className="w-full flex flex-col items-center p-2 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <img src={getEntityImage(s.id, 1)} alt={s.name} className="w-10 h-10 object-contain" />
                      <span className="text-[11px] font-semibold text-slate-800 truncate w-full text-center mt-1">
                        {s.name.replace(' Spell', '')}
                      </span>
                      <span className="text-[10px] text-slate-400">{s.spellSpace}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenItem({ type: 'entity', id: s.id })}
                      className="absolute top-1 right-1 p-1 rounded-full text-slate-400 hover:text-slate-800 hover:bg-white cursor-pointer"
                      title={`Inspect ${s.name}`}
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* CWL Medal Calculator */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5">
          <img src={getResourceImage('CWL Medals')} alt="CWL" className="w-7 h-7 object-contain" />
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">120 CWL Medals: Hammer vs. 4 Builder Potions?</h3>
            <p className="text-xs text-slate-500">Slide your upgrade length to see which saves more time.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-center">
          <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Upgrade Length</span>
                <span>{upgradeDays} Days</span>
              </div>
              <input
                type="range"
                min={3}
                max={16}
                step={0.5}
                value={upgradeDays}
                onChange={(e) => setUpgradeDays(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Builders Working</span>
                <span>{activeBuilders} Builders</span>
              </div>
              <input
                type="range"
                min={2}
                max={6}
                value={activeBuilders}
                onChange={(e) => setActiveBuilders(Number(e.target.value))}
                className="w-full accent-slate-800 cursor-pointer"
              />
            </div>
          </div>

          <div
            className={`rounded-xl p-4 border flex items-center gap-3.5 ${
              hammerBetter ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <img src="./coc/magic_items/hammer_of_building.webp" alt="Hammer" className="w-12 h-12 object-contain" />
            <div>
              <div className="text-sm font-extrabold text-slate-900">Hammer of Building</div>
              <div className="text-xs text-slate-600">Saves <strong>{upgradeDays} Days</strong> + Free Loot</div>
              {hammerBetter && (
                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                  Better Choice
                </span>
              )}
            </div>
          </div>

          <div
            className={`rounded-xl p-4 border flex items-center gap-3.5 ${
              !hammerBetter ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <img src="./coc/magic_items/builder_potion.webp" alt="Potion" className="w-12 h-12 object-contain" />
            <div>
              <div className="text-sm font-extrabold text-slate-900">4× Builder Potions</div>
              <div className="text-xs text-slate-600">Saves <strong>{potionDaysSaved} Total Days</strong> ({activeBuilders} builders)</div>
              {!hammerBetter && (
                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                  Better Choice
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
