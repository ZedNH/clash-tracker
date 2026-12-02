import React, { useState, useMemo } from 'react';
import { Upload, Check } from 'lucide-react';
import {
  TOWN_HALLS,
  COC_ENTITIES,
  calculateEntityRemaining,
  formatResource,
  formatDuration,
} from '../data/cocData';
import { getTownHallImage, getEntityImage, getResourceImage } from '../utils/cocImages';

const STEP_GROUPS = [
  {
    key: 'S',
    title: '1. Upgrade First — Offense, Lab & Heroes',
    subtitle: 'Gives more army space, spells, hero strength, and troop levels right away.',
  },
  {
    key: 'A',
    title: '2. Next — Strongest Defenses & Main War Troops',
    subtitle: 'Key defenses (Infernos, Monolith, Firespitter, Merged Towers) and main war units.',
  },
  {
    key: 'BC',
    title: '3. Finish Last — Point Defenses, Traps, Collectors & Walls',
    subtitle: 'Upgrade these while finishing your Town Hall.',
  },
];

export default function VillagePlannerTab({
  villageTH,
  onChangeTH,
  levels,
  onUpdateLevel,
  onApplyPreset,
  builders,
  onChangeBuilders,
  onOpenImport,
  onOpenItem,
}) {
  const [view, setView] = useState('plan'); // 'plan' | 'edit'
  const [categoryFilter, setCategoryFilter] = useState('All');

  const stats = useMemo(() => {
    let gold = 0;
    let elixir = 0;
    let de = 0;
    let builderHours = 0;
    let labHours = 0;
    let maxPts = 0;
    let currPts = 0;

    const allItems = [];
    const remainingItems = [];

    for (const entity of COC_ENTITIES) {
      const thMax = entity.maxLvlByTH[villageTH - 1] || 0;
      const count = entity.countByTH ? entity.countByTH[villageTH - 1] ?? 1 : 1;
      if (thMax <= 0 || count <= 0) continue;

      const curr = Math.min(thMax, Math.max(0, levels[entity.id] ?? 0));
      const rem = calculateEntityRemaining(entity, curr, villageTH, 0);

      if (entity.id !== 'wall') {
        maxPts += thMax;
        currPts += curr;
      }

      if (rem.totalCost > 0) {
        if (entity.resource === 'Gold') gold += rem.totalCost;
        else if (entity.resource === 'Elixir') elixir += rem.totalCost;
        else if (entity.resource === 'Dark Elixir') de += rem.totalCost;
        else {
          gold += rem.totalCost / 2;
          elixir += rem.totalCost / 2;
        }
      }

      if (rem.totalHours > 0) {
        if (entity.category === 'Laboratory') labHours += rem.totalHours;
        else builderHours += rem.totalHours;
      }

      const item = { ...entity, curr, thMax, ...rem };
      allItems.push(item);
      if (curr < thMax) remainingItems.push(item);
    }

    const progressPct = maxPts > 0 ? Math.round((currPts / maxPts) * 100) : 100;

    return {
      gold,
      elixir,
      de,
      builderTime: builderHours / Math.max(1, builders),
      labTime: labHours,
      progressPct,
      allItems,
      remainingItems,
    };
  }, [villageTH, levels, builders]);

  const visibleEditItems = useMemo(() => {
    if (categoryFilter === 'All') return stats.allItems;
    return stats.allItems.filter((i) => i.category === categoryFilter);
  }, [stats.allItems, categoryFilter]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Village Summary Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenItem({ type: 'townhall', th: villageTH })}
              className="shrink-0 p-1 rounded-2xl hover:bg-slate-50 transition cursor-pointer"
              title="Tap to inspect Town Hall"
            >
              <img
                src={getTownHallImage(villageTH)}
                alt={`TH${villageTH}`}
                className="w-15 h-15 sm:w-16 sm:h-16 object-contain"
              />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={villageTH}
                  onChange={(e) => onChangeTH(Number(e.target.value))}
                  className="text-base sm:text-lg font-extrabold text-slate-900 bg-slate-100 hover:bg-slate-200/70 rounded-xl px-2.5 py-1.5 cursor-pointer focus:outline-none"
                >
                  {TOWN_HALLS.map((t) => (
                    <option key={t.th} value={t.th}>
                      Town Hall {t.th}
                    </option>
                  ))}
                </select>

                <select
                  value={builders}
                  onChange={(e) => onChangeBuilders(Number(e.target.value))}
                  className="text-xs font-semibold text-slate-700 bg-slate-100 rounded-xl px-2.5 py-2 cursor-pointer focus:outline-none"
                >
                  {[2, 3, 4, 5, 6].map((b) => (
                    <option key={b} value={b}>
                      {b} Builders
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                {[
                  { id: 'rushed', label: 'Rushed' },
                  { id: 'prev_max', label: 'New TH' },
                  { id: 'mid_th', label: 'Halfway' },
                  { id: 'max_th', label: 'Maxed' },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onApplyPreset(p.id)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={onOpenImport}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shadow-2xs cursor-pointer"
          >
            <Upload className="w-4 h-4" /> Import Game JSON
          </button>
        </div>

        {/* Progress + Remaining Resources */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-600">TH{villageTH} Progress</span>
              <span className="text-slate-900">{stats.progressPct}% Done</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${stats.progressPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <img src={getResourceImage('Gold')} alt="Gold" className="w-5 h-5 object-contain" />
              <div>
                <div className="text-[10px] text-slate-500">Gold Left</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">{formatResource(stats.gold, 'Gold')}</div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <img src={getResourceImage('Elixir')} alt="Elixir" className="w-5 h-5 object-contain" />
              <div>
                <div className="text-[10px] text-slate-500">Elixir Left</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">{formatResource(stats.elixir, 'Elixir')}</div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <img src={getResourceImage('Dark Elixir')} alt="DE" className="w-5 h-5 object-contain" />
              <div>
                <div className="text-[10px] text-slate-500">Dark Elixir</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">{formatResource(stats.de, 'Dark Elixir')}</div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2">
              <div className="text-[10px] text-slate-500">Builders ({builders}x)</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">{formatDuration(stats.builderTime)}</div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 col-span-2 sm:col-span-1">
              <div className="text-[10px] text-slate-500">Lab Time</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900">{formatDuration(stats.labTime)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="grid grid-cols-2 sm:inline-flex bg-white border border-slate-200 rounded-xl p-1">
          <button
            onClick={() => setView('plan')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
              view === 'plan' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Upgrade Plan ({stats.remainingItems.length})
          </button>
          <button
            onClick={() => setView('edit')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
              view === 'edit' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All My Items
          </button>
        </div>

        {view === 'edit' && (
          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {['All', 'Heroes & Pets', 'Army & Resources', 'Defenses', 'Laboratory', 'Traps & Walls'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 1: Upgrade Plan (Every Card Opens Popup on Tap!) */}
      {view === 'plan' ? (
        stats.remainingItems.length === 0 ? (
          <div className="bg-white border border-emerald-200 rounded-2xl p-8 text-center space-y-2">
            <img src={getTownHallImage(villageTH)} alt="Maxed" className="w-20 h-20 object-contain mx-auto" />
            <h3 className="text-lg font-extrabold text-slate-900">Town Hall {villageTH} is 100% Maxed!</h3>
            <p className="text-xs text-slate-500">Switch to TH{Math.min(19, villageTH + 1)} above when you upgrade.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {STEP_GROUPS.map((group) => {
              const items = stats.remainingItems.filter((i) =>
                group.key === 'BC' ? i.priority === 'B' || i.priority === 'C' : i.priority === group.key
              );
              if (items.length === 0) return null;

              return (
                <div key={group.key} className="space-y-2.5">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{group.title}</h3>
                    <p className="text-xs text-slate-500">{group.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => onOpenItem({ type: 'entity', id: item.id })}
                        className="bg-white border border-slate-200 hover:border-amber-400 active:scale-[0.99] rounded-2xl p-3 flex items-center gap-3 shadow-2xs transition cursor-pointer"
                      >
                        <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5 shrink-0">
                          <img
                            src={getEntityImage(item.id, Math.max(1, item.curr))}
                            alt={item.name}
                            className="w-full h-full object-contain"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = getEntityImage(item.id, 1);
                            }}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm text-slate-900 truncate">
                            {item.name} {item.count > 1 && <span className="text-slate-400 font-normal">×{item.count}</span>}
                          </div>
                          <div className="text-xs font-semibold text-slate-700 mt-0.5">
                            Lv {item.curr} → <span className="text-amber-600 font-bold">Lv {item.thMax}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500">
                            <img
                              src={getResourceImage(item.resource === 'Gold / Elixir' ? 'Gold' : item.resource)}
                              alt=""
                              className="w-3.5 h-3.5 object-contain"
                            />
                            <span className="truncate">
                              {formatResource(item.nextStepCost, item.resource)} • {formatDuration(item.nextStepHours)}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateLevel(item.id, Math.min(item.thMax, item.curr + 1));
                          }}
                          className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold cursor-pointer shrink-0"
                          title="Quick +1 Level"
                        >
                          +1 Lv
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* VIEW 2: Clean Visual Grid — Tap Any Item to Open Big Popup & Edit! */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {visibleEditItems.map((item) => {
            const maxed = item.curr >= item.thMax;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenItem({ type: 'entity', id: item.id })}
                className={`text-center bg-white rounded-2xl p-3 border transition cursor-pointer active:scale-[0.98] flex flex-col items-center ${
                  maxed ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 hover:border-amber-400'
                }`}
              >
                <div className="w-15 h-15 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5">
                  <img
                    src={getEntityImage(item.id, Math.max(1, item.curr))}
                    alt={item.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = getEntityImage(item.id, 1);
                    }}
                  />
                </div>

                <div className="font-bold text-xs sm:text-sm text-slate-900 truncate w-full mt-2">{item.name}</div>
                <div className={`text-xs font-extrabold mt-0.5 flex items-center gap-1 ${maxed ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {maxed && <Check className="w-3.5 h-3.5" />}
                  <span>Lv {item.curr} / {item.thMax}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1">Tap to edit</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
