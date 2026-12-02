import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { TOWN_HALLS, COC_ENTITIES, estimateUpgradeStep, formatResource, formatDuration } from '../data/cocData';
import { getTownHallImage, getEntityImage, getResourceImage } from '../utils/cocImages';

const CATEGORIES = ['All', 'Heroes & Pets', 'Defenses', 'Army & Resources', 'Laboratory', 'Traps & Walls'];

export default function MaxLevelsTab({ selectedTH, onSelectTH, onOpenItem }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [onlyNew, setOnlyNew] = useState(false);

  const thInfo = TOWN_HALLS[selectedTH - 1] || TOWN_HALLS[18];

  const items = useMemo(() => {
    return COC_ENTITIES.map((entity) => {
      const maxLvl = entity.maxLvlByTH[selectedTH - 1] || 0;
      const prevMax = selectedTH > 1 ? entity.maxLvlByTH[selectedTH - 2] || 0 : 0;
      const count = entity.countByTH ? entity.countByTH[selectedTH - 1] ?? 1 : 1;
      const delta = maxLvl - prevMax;
      const isNew = prevMax === 0 && maxLvl > 0;
      const step = maxLvl > 0 ? estimateUpgradeStep(entity, maxLvl, 0) : { cost: 0, hours: 0 };

      return { ...entity, maxLvl, prevMax, count, delta, isNew, step };
    }).filter((item) => {
      if (item.maxLvl <= 0 || item.count <= 0) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (onlyNew && item.delta <= 0) return false;
      if (search.trim()) {
        return item.name.toLowerCase().includes(search.toLowerCase());
      }
      return true;
    });
  }, [selectedTH, category, search, onlyNew]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Visual Town Hall Strip (TH1 – TH19) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500">Town Hall (TH1 – TH19)</span>
          <span className="text-[11px] text-slate-400">Tap any item below for details</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TOWN_HALLS.map((t) => {
            const active = t.th === selectedTH;
            return (
              <button
                key={t.th}
                onClick={() => onSelectTH(t.th)}
                className={`flex flex-col items-center justify-center min-w-[64px] p-2 rounded-xl border transition cursor-pointer shrink-0 ${
                  active
                    ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <img
                  src={getTownHallImage(t.th)}
                  alt={`TH${t.th}`}
                  className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
                  loading="lazy"
                />
                <span className={`text-[11px] font-bold mt-1 ${active ? 'text-amber-700' : 'text-slate-700'}`}>
                  TH {t.th}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clickable Selected Town Hall Summary */}
      <div
        onClick={() => onOpenItem({ type: 'townhall', th: selectedTH })}
        className="bg-white rounded-2xl border border-slate-200 hover:border-amber-400 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-2xs cursor-pointer transition"
      >
        <div className="flex items-center gap-3.5">
          <img
            src={getTownHallImage(selectedTH)}
            alt={thInfo.name}
            className="w-14 h-14 sm:w-18 sm:h-18 object-contain shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">Town Hall {selectedTH}</h2>
              <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                Tap to inspect
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{thInfo.unlock}</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 w-full sm:w-auto">
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-slate-500">Army</div>
            <div className="text-sm font-bold text-slate-900">{thInfo.campSpace}</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-slate-500">Spells</div>
            <div className="text-sm font-bold text-slate-900">{thInfo.spellSpace}</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-slate-500">CC</div>
            <div className="text-sm font-bold text-slate-900">{thInfo.ccTroops || '—'}</div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-center">
            <div className="text-[10px] font-medium text-slate-500">Walls</div>
            <div className="text-sm font-bold text-slate-900">
              {thInfo.wallCount > 0 ? `Lv ${thInfo.maxWallLvl}` : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition cursor-pointer ${
                category === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-full cursor-pointer select-none shrink-0">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="accent-amber-500"
            />
            New/Upgraded
          </label>

          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Responsive 2-Column Phone / 4-Column Desktop Clickable Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenItem({ type: 'entity', id: item.id })}
            className="text-left bg-white border border-slate-200 hover:border-amber-400 active:scale-[0.99] rounded-2xl p-3 flex flex-col sm:flex-row items-center sm:items-center gap-2.5 sm:gap-3.5 shadow-2xs transition cursor-pointer"
          >
            <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5 shrink-0">
              <img
                src={getEntityImage(item.id, item.maxLvl)}
                alt={item.name}
                className="w-full h-full object-contain"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = getEntityImage(item.id, 1);
                }}
              />
            </div>

            <div className="min-w-0 flex-1 w-full text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-between gap-1">
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{item.name}</h3>
                {item.count > 1 && (
                  <span className="text-[10px] font-semibold text-slate-400 shrink-0">×{item.count}</span>
                )}
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
                <span className="text-sm sm:text-base font-extrabold text-amber-600">Lv {item.maxLvl}</span>
                {item.isNew ? (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-700">
                    NEW
                  </span>
                ) : item.delta > 0 ? (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-700">
                    +{item.delta}
                  </span>
                ) : null}
              </div>

              <div className="hidden sm:flex items-center gap-1 mt-1 text-[11px] text-slate-500">
                <img
                  src={getResourceImage(item.resource === 'Gold / Elixir' ? 'Gold' : item.resource)}
                  alt=""
                  className="w-3.5 h-3.5 object-contain"
                />
                <span className="truncate">
                  {formatResource(item.step.cost, item.resource)} • {formatDuration(item.step.hours)}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
