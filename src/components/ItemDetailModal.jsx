import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, Sparkles } from 'lucide-react';
import {
  TOWN_HALLS,
  COC_ENTITIES,
  calculateEntityRemaining,
  estimateUpgradeStep,
  formatResource,
  formatDuration,
} from '../data/cocData';
import { HERO_EQUIPMENT, calculateOreCost } from '../data/equipmentAndItems';
import {
  getEntityImage,
  getTownHallImage,
  getEquipmentImage,
  getHeroImageByName,
  getResourceImage,
  hasLevelVisuals,
} from '../utils/cocImages';

/**
 * Universal clickable item popup!
 * `selectedItem` can be:
 *  - { type: 'entity', id: 'inferno_tower' }
 *  - { type: 'equipment', id: 'spiky_ball' }
 *  - { type: 'townhall', th: 19 }
 */
export default function ItemDetailModal({
  selectedItem,
  onClose,
  villageTH,
  onChangeVillageTH,
  levels,
  onUpdateLevel,
  equipmentState,
  onUpdateEquipment,
}) {
  const [previewLevel, setPreviewLevel] = useState(1);
  const [th19Variant, setTh19Variant] = useState('default'); // default | barbarian | archer | wizard

  useEffect(() => {
    if (!selectedItem) return;
    if (selectedItem.type === 'entity') {
      const ent = COC_ENTITIES.find((e) => e.id === selectedItem.id);
      if (ent) {
        const curr = levels[ent.id] || ent.maxLvlByTH[villageTH - 1] || 1;
        setPreviewLevel(Math.max(1, curr));
      }
    } else if (selectedItem.type === 'townhall') {
      setPreviewLevel(selectedItem.th || villageTH);
      setTh19Variant('default');
    }
  }, [selectedItem, villageTH, levels]);

  if (!selectedItem) return null;

  // ==================== 1. TOWN HALL POPUP ====================
  if (selectedItem.type === 'townhall') {
    const activeTH = Math.max(1, Math.min(19, previewLevel || selectedItem.th || villageTH));
    const thData = TOWN_HALLS[activeTH - 1] || TOWN_HALLS[18];

    const thImgSrc =
      activeTH === 19 && th19Variant !== 'default'
        ? `./coc/buildings/home-village/town_hall/level_19_${th19Variant}.webp`
        : getTownHallImage(activeTH);

    return (
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
        onClick={onClose}
      >
        <div
          className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 space-y-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-bold text-amber-600">Town Hall Showcase (TH1 – TH19)</span>
              <h3 className="text-2xl font-extrabold text-slate-900">{thData.name}</h3>
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Big Image Stage */}
          <div className="bg-gradient-to-b from-slate-50 to-slate-100/80 border border-slate-200 rounded-2xl p-6 flex flex-col items-center">
            <img
              src={thImgSrc}
              alt={thData.name}
              className="w-40 h-40 sm:w-44 sm:h-44 object-contain drop-shadow-md transition-all"
            />

            {/* TH19 Guardian/Troop Mode Switcher! */}
            {activeTH === 19 && (
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                {[
                  { id: 'default', label: 'Base TH19' },
                  { id: 'barbarian', label: 'Barbarian Hall' },
                  { id: 'archer', label: 'Archer Hall' },
                  { id: 'wizard', label: 'Wizard Hall' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setTh19Variant(m.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                      th19Variant === m.id
                        ? 'bg-amber-500 text-white'
                        : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}

            <p className="text-xs text-slate-600 text-center mt-3 max-w-sm">{thData.unlock}</p>
          </div>

          {/* Scrub TH 1..19 */}
          <div>
            <div className="text-xs font-bold text-slate-500 mb-2">Tap any Town Hall (1 – 19) to inspect</div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {TOWN_HALLS.map((t) => (
                <button
                  key={t.th}
                  onClick={() => setPreviewLevel(t.th)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 cursor-pointer border ${
                    t.th === activeTH
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  TH{t.th}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              <div className="text-[11px] text-slate-500">Army Space</div>
              <div className="text-base font-extrabold text-slate-900">{thData.campSpace}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              <div className="text-[11px] text-slate-500">Spells</div>
              <div className="text-base font-extrabold text-slate-900">{thData.spellSpace}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              <div className="text-[11px] text-slate-500">CC Space</div>
              <div className="text-base font-extrabold text-slate-900">{thData.ccTroops || '—'}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              <div className="text-[11px] text-slate-500">Max Walls</div>
              <div className="text-base font-extrabold text-slate-900">
                {thData.wallCount ? `${thData.wallCount} (Lv ${thData.maxWallLvl})` : '—'}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onChangeVillageTH(activeTH);
              onClose();
            }}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-extrabold cursor-pointer"
          >
            {villageTH === activeTH ? `Currently Your Village (TH${activeTH})` : `Set My Village to Town Hall ${activeTH}`}
          </button>
        </div>
      </div>
    );
  }

  // ==================== 2. HERO EQUIPMENT POPUP ====================
  if (selectedItem.type === 'equipment') {
    const eq = HERO_EQUIPMENT.find((e) => e.id === selectedItem.id);
    if (!eq) return null;

    const maxCap = eq.rarity === 'Epic' ? 27 : 18;
    const st = equipmentState[eq.id] || { current: 1, target: 1 };
    const ore = calculateOreCost(eq.rarity, st.current, st.target);
    const nextOre = st.current < maxCap ? calculateOreCost(eq.rarity, st.current, st.current + 1) : { shiny: 0, glowy: 0, starry: 0 };

    return (
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
        onClick={onClose}
      >
        <div
          className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    eq.rarity === 'Epic' ? 'bg-purple-100 text-purple-700' : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  {eq.rarity} Equipment
                </span>
                {eq.tier === 'S' && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    Top Meta
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{eq.name}</h3>
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Big Equipment Visual */}
          <div className="bg-gradient-to-b from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-6 flex flex-col items-center relative">
            <img
              src={getEquipmentImage(eq.id)}
              alt={eq.name}
              className="w-36 h-36 sm:w-40 sm:h-40 object-contain drop-shadow-md"
            />
            <div className="mt-3 inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-1 text-xs font-bold text-slate-700">
              <img src={getHeroImageByName(eq.hero)} alt={eq.hero} className="w-5 h-5 object-contain" />
              <span>{eq.hero}</span>
            </div>
          </div>

          {/* Description & Best Pair */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs space-y-1.5">
            <p className="text-slate-700 leading-relaxed">{eq.desc}</p>
            <div className="pt-1 text-slate-600">
              Best paired with: <strong className="text-slate-900">{eq.pairWith}</strong> • Recommended Sweet Spot:{' '}
              <strong className="text-amber-600">Lv {eq.sweetSpot}</strong>
            </div>
          </div>

          {/* Edit Current & Target Levels */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">My Current Level</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const c = Math.max(1, st.current - 1);
                    onUpdateEquipment(eq.id, c, Math.max(c, st.target));
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-base font-extrabold text-slate-900 min-w-[60px] text-center">
                  Lv {st.current}
                </span>
                <button
                  onClick={() => {
                    const c = Math.min(maxCap, st.current + 1);
                    onUpdateEquipment(eq.id, c, Math.max(c, st.target));
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-700">Planned Target Level</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const t = Math.max(st.current, st.target - 1);
                    onUpdateEquipment(eq.id, st.current, t);
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-base font-extrabold text-amber-600 min-w-[60px] text-center">
                  Lv {st.target}
                </span>
                <button
                  onClick={() => {
                    const t = Math.min(maxCap, st.target + 1);
                    onUpdateEquipment(eq.id, st.current, t);
                  }}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => onUpdateEquipment(eq.id, st.current, Math.max(st.current, eq.sweetSpot))}
                className="flex-1 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold cursor-pointer"
              >
                Target Sweet Spot (Lv {eq.sweetSpot})
              </button>
              <button
                onClick={() => onUpdateEquipment(eq.id, maxCap, maxCap)}
                className="flex-1 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold cursor-pointer"
              >
                Mark Maxed (Lv {maxCap})
              </button>
            </div>
          </div>

          {/* Ore Breakdown */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-center">
              <img src={getResourceImage('Shiny')} alt="Shiny" className="w-6 h-6 mx-auto" />
              <div className="text-sm font-extrabold text-slate-900 mt-1">{ore.shiny.toLocaleString()}</div>
              <div className="text-[10px] text-sky-700 font-semibold">Shiny Needed</div>
            </div>
            <div className="bg-fuchsia-50 border border-fuchsia-200 rounded-xl p-3 text-center">
              <img src={getResourceImage('Glowy')} alt="Glowy" className="w-6 h-6 mx-auto" />
              <div className="text-sm font-extrabold text-slate-900 mt-1">{ore.glowy.toLocaleString()}</div>
              <div className="text-[10px] text-fuchsia-700 font-semibold">Glowy Needed</div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
              <img src={getResourceImage('Starry')} alt="Starry" className="w-6 h-6 mx-auto" />
              <div className="text-sm font-extrabold text-slate-900 mt-1">{ore.starry.toLocaleString()}</div>
              <div className="text-[10px] text-amber-700 font-semibold">Starry Needed</div>
            </div>
          </div>

          {st.current < maxCap && (
            <div className="text-[11px] text-slate-500 text-center">
              Next single upgrade (Lv {st.current + 1}): {nextOre.shiny} Shiny, {nextOre.glowy} Glowy, {nextOre.starry} Starry
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== 3. VILLAGE ENTITY POPUP (BUILDINGS, HEROES, TROOPS, SPELLS, PETS, TRAPS) ====================
  const entity = COC_ENTITIES.find((e) => e.id === selectedItem.id);
  if (!entity) return null;

  const globalMax = Math.max(...entity.maxLvlByTH);
  const myTHMax = entity.maxLvlByTH[villageTH - 1] || 0;
  const prevTHMax = villageTH > 1 ? entity.maxLvlByTH[villageTH - 2] || 0 : 0;
  const unlockTHIndex = entity.maxLvlByTH.findIndex((lvl) => lvl > 0);
  const unlockTH = unlockTHIndex >= 0 ? unlockTHIndex + 1 : 1;

  const myCurr = myTHMax > 0 ? Math.min(myTHMax, Math.max(0, levels[entity.id] ?? 0)) : 0;
  const remaining = calculateEntityRemaining(entity, myCurr, villageTH, 0);
  const canPreviewLevels = hasLevelVisuals(entity.id) && globalMax > 1;
  const shownSpriteLevel = canPreviewLevels ? previewLevel : Math.max(1, myCurr || myTHMax || 1);
  const previewStep = estimateUpgradeStep(entity, shownSpriteLevel, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                {entity.subCategory}
              </span>
              {entity.housing && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                  {entity.housing} Housing Space
                </span>
              )}
              {entity.spellSpace && (
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold">
                  {entity.spellSpace} Spell Space
                </span>
              )}
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{entity.name}</h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BIG Visual Image Showcase */}
        <div className="bg-gradient-to-b from-slate-50 to-slate-100/90 border border-slate-200 rounded-2xl p-6 flex flex-col items-center">
          <img
            src={getEntityImage(entity.id, shownSpriteLevel)}
            alt={entity.name}
            className="w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-md transition-all"
            onError={(e) => {
              e.currentTarget.src = getEntityImage(entity.id, 1);
            }}
          />

          {canPreviewLevels && (
            <div className="w-full mt-4 pt-3 border-t border-slate-200/80">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1.5">
                <span>Appearance Preview: Level {shownSpriteLevel}</span>
                <span>
                  Est. Lv {shownSpriteLevel}: {formatResource(previewStep.cost, entity.resource)} • {formatDuration(previewStep.hours)}
                </span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {Array.from({ length: globalMax }, (_, idx) => idx + 1).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setPreviewLevel(lvl)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 cursor-pointer border ${
                      shownSpriteLevel === lvl
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Lv {lvl}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Direct Edit My Village Level Controls */}
        {myTHMax > 0 ? (
          <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-600">My Village Level (TH{villageTH})</div>
                <div className="text-lg font-extrabold text-slate-900">
                  Level {myCurr} <span className="text-sm font-semibold text-slate-500">/ {myTHMax} Max</span>
                </div>
              </div>

              {remaining.count > 1 && (
                <span className="px-2.5 py-1 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-700">
                  ×{remaining.count} at TH{villageTH}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  const next = Math.max(0, myCurr - 1);
                  onUpdateLevel(entity.id, next);
                  if (canPreviewLevels && next >= 1) setPreviewLevel(next);
                }}
                className="p-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <input
                type="range"
                min={0}
                max={myTHMax}
                value={myCurr}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onUpdateLevel(entity.id, val);
                  if (canPreviewLevels && val >= 1) setPreviewLevel(val);
                }}
                className="flex-1 accent-amber-500 cursor-pointer"
              />

              <button
                onClick={() => {
                  const next = Math.min(myTHMax, myCurr + 1);
                  onUpdateLevel(entity.id, next);
                  if (canPreviewLevels && next >= 1) setPreviewLevel(next);
                }}
                className="p-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onUpdateLevel(entity.id, 0)}
                className="py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Not Built (0)
              </button>
              <button
                onClick={() => {
                  onUpdateLevel(entity.id, prevTHMax);
                  if (canPreviewLevels && prevTHMax >= 1) setPreviewLevel(prevTHMax);
                }}
                className="py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Prev TH ({prevTHMax})
              </button>
              <button
                onClick={() => {
                  onUpdateLevel(entity.id, myTHMax);
                  if (canPreviewLevels) setPreviewLevel(myTHMax);
                }}
                className="py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" /> Max ({myTHMax})
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              {unlockTH > villageTH ? (
                <>Unlocks at <strong>Town Hall {unlockTH}</strong> (your village is currently TH{villageTH}).</>
              ) : (
                <>Merged into higher-tier defenses at Town Hall {villageTH}.</>
              )}
            </div>
            {unlockTH > villageTH && (
              <button
                onClick={() => onChangeVillageTH(unlockTH)}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Switch Village to TH{unlockTH}
              </button>
            )}
          </div>
        )}

        {/* Upgrade Costs & Tactical Tip */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="text-[11px] text-slate-500">Next Upgrade</div>
            {remaining.levelsLeft > 0 ? (
              <div className="flex items-center gap-1.5 mt-1">
                <img
                  src={getResourceImage(entity.resource === 'Gold / Elixir' ? 'Gold' : entity.resource)}
                  alt=""
                  className="w-4 h-4 object-contain"
                />
                <span className="text-sm font-extrabold text-slate-900">
                  {formatResource(remaining.nextStepCost, entity.resource)} • {formatDuration(remaining.nextStepHours)}
                </span>
              </div>
            ) : (
              <div className="text-sm font-bold text-emerald-600 mt-1">Maxed for TH{villageTH}</div>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="text-[11px] text-slate-500">Total Left at TH{villageTH}</div>
            {remaining.levelsLeft > 0 ? (
              <div className="text-sm font-extrabold text-slate-900 mt-1">
                {formatResource(remaining.totalCost, entity.resource)} • {formatDuration(remaining.totalHours)}
              </div>
            ) : (
              <div className="text-sm font-bold text-emerald-600 mt-1">0 Left</div>
            )}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 leading-relaxed flex gap-2">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>{entity.note}</span>
        </div>

        {/* Full TH1 - TH19 Progression Caps */}
        <div>
          <div className="text-xs font-bold text-slate-600 mb-2">Max Level by Town Hall (TH1 – TH19)</div>
          <div className="grid grid-cols-5 sm:grid-cols-7 gap-1.5">
            {entity.maxLvlByTH.map((cap, idx) => {
              const thNum = idx + 1;
              const cnt = entity.countByTH ? entity.countByTH[idx] ?? 1 : 1;
              if (cap <= 0 || cnt <= 0) return null;
              const isMyTH = thNum === villageTH;

              return (
                <button
                  key={thNum}
                  onClick={() => {
                    if (canPreviewLevels) setPreviewLevel(cap);
                  }}
                  className={`rounded-xl p-2 text-center border transition cursor-pointer ${
                    isMyTH
                      ? 'bg-amber-50 border-amber-500 ring-1 ring-amber-400'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-[10px] font-bold text-slate-500">TH{thNum}</div>
                  <div className="text-xs font-extrabold text-slate-900">Lv {cap}</div>
                  {entity.countByTH && (
                    <div className="text-[9px] text-slate-400">×{cnt}</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
