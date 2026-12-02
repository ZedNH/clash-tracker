import React, { useState, useMemo } from 'react';
import { SIMPLE_BASE_SHAPES, findBestWarArmies } from '../data/warStrategies';
import { getTownHallImage, getEntityImage, getEquipmentImage } from '../utils/cocImages';

export default function ClanWarTab({ villageTH, onOpenItem }) {
  const [attackerTH, setAttackerTH] = useState(Math.max(7, villageTH));
  const [defenderTH, setDefenderTH] = useState(Math.max(7, villageTH));
  const [baseShape, setBaseShape] = useState('diamond');
  const [infernoMode, setInfernoMode] = useState('multi');

  const armies = useMemo(
    () => findBestWarArmies({ attackerTH, defenderTH, baseShape, infernoMode }),
    [attackerTH, defenderTH, baseShape, infernoMode]
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* War Setup */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">Clan War Attack Helper</h2>
            <p className="text-xs text-slate-500">Tap any troop, spell, hero, or equipment icon below to inspect it.</p>
          </div>

          {/* Attacker vs Defender TH (TH7 – TH19) */}
          <div className="flex items-center justify-between sm:justify-start gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenItem({ type: 'townhall', th: attackerTH })}
                className="cursor-pointer"
              >
                <img src={getTownHallImage(attackerTH)} alt="" className="w-9 h-9 object-contain" />
              </button>
              <div>
                <div className="text-[10px] font-semibold text-slate-500">You</div>
                <select
                  value={attackerTH}
                  onChange={(e) => setAttackerTH(Number(e.target.value))}
                  className="text-xs font-extrabold text-slate-900 bg-transparent cursor-pointer focus:outline-none"
                >
                  {Array.from({ length: 13 }, (_, i) => i + 7).map((th) => (
                    <option key={th} value={th}>TH {th}</option>
                  ))}
                </select>
              </div>
            </div>

            <span className="text-xs font-black text-slate-400">VS</span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenItem({ type: 'townhall', th: defenderTH })}
                className="cursor-pointer"
              >
                <img src={getTownHallImage(defenderTH)} alt="" className="w-9 h-9 object-contain" />
              </button>
              <div>
                <div className="text-[10px] font-semibold text-slate-500">Enemy</div>
                <select
                  value={defenderTH}
                  onChange={(e) => setDefenderTH(Number(e.target.value))}
                  className="text-xs font-extrabold text-slate-900 bg-transparent cursor-pointer focus:outline-none"
                >
                  {Array.from({ length: 13 }, (_, i) => i + 7).map((th) => (
                    <option key={th} value={th}>TH {th}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Base Shape Selector */}
        <div>
          <div className="text-xs font-bold text-slate-600 mb-2">Enemy Base Layout</div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {SIMPLE_BASE_SHAPES.map((shape) => {
              const active = shape.id === baseShape;
              return (
                <button
                  key={shape.id}
                  onClick={() => setBaseShape(shape.id)}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    active
                      ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <img
                    src={getEntityImage(shape.iconEntity, shape.iconLvl)}
                    alt={shape.name}
                    className="w-8 h-8 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">{shape.name}</div>
                    <div className="text-[10px] text-slate-500 line-clamp-1">{shape.hint}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inferno Toggle */}
        {defenderTH >= 10 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-600 mr-1">Enemy Infernos:</span>
            {[
              { id: 'multi', label: 'Multi-Target' },
              { id: 'single', label: 'Single-Target' },
            ].map((inf) => (
              <button
                key={inf.id}
                onClick={() => setInfernoMode(inf.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  infernoMode === inf.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <img src={getEntityImage('inferno_tower', 8)} alt="" className="w-4 h-4 object-contain" />
                {inf.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Recommended Armies (Every Unit/Spell/Hero/Equipment Icon is Clickable!) */}
      <div className="space-y-4">
        {armies.map((army, idx) => (
          <div
            key={army.id}
            className={`bg-white rounded-2xl border p-4 sm:p-5 space-y-4 shadow-2xs ${
              idx === 0 ? 'border-amber-400 ring-1 ring-amber-400/30' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                {idx === 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">
                    Best Pick
                  </span>
                )}
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{army.name}</h3>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  army.difficulty === 'Easy'
                    ? 'bg-emerald-100 text-emerald-700'
                    : army.difficulty === 'Medium'
                    ? 'bg-sky-100 text-sky-700'
                    : 'bg-purple-100 text-purple-700'
                }`}
              >
                {army.difficulty}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {/* Clickable Troops, Siege & Spells */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-3">
                <div>
                  <div className="text-[11px] font-bold text-slate-500 mb-2">Troops & Siege (Tap any icon)</div>
                  <div className="flex flex-wrap gap-2">
                    {army.troops.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onOpenItem({ type: 'entity', id: t.id })}
                        className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-white border border-slate-200 hover:border-amber-400 flex items-center justify-center p-1.5 cursor-pointer transition"
                        title={`Inspect ${t.name}`}
                      >
                        <img src={getEntityImage(t.id, 1)} alt={t.name} className="w-full h-full object-contain" />
                        <span className="absolute -top-1.5 -right-1.5 px-1.5 rounded-md bg-slate-900 text-white text-[10px] font-extrabold">
                          ×{t.count}
                        </span>
                      </button>
                    ))}

                    {army.siege && defenderTH >= 10 && (
                      <button
                        type="button"
                        onClick={() => onOpenItem({ type: 'entity', id: army.siege.id })}
                        className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-amber-50 border border-amber-300 hover:border-amber-500 flex items-center justify-center p-1.5 cursor-pointer transition"
                        title={`Inspect ${army.siege.name}`}
                      >
                        <img
                          src={getEntityImage(army.siege.id, 1)}
                          alt={army.siege.name}
                          className="w-full h-full object-contain"
                        />
                        <span className="absolute -bottom-1.5 px-1 rounded bg-amber-500 text-white text-[9px] font-bold">
                          CC
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-slate-500 mb-2">Spells</div>
                  <div className="flex flex-wrap gap-2">
                    {army.spells.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onOpenItem({ type: 'entity', id: s.id })}
                        className="relative w-12 h-12 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 flex items-center justify-center p-1.5 cursor-pointer transition"
                        title={`Inspect ${s.name}`}
                      >
                        <img src={getEntityImage(s.id, 1)} alt={s.name} className="w-full h-full object-contain" />
                        <span className="absolute -top-1.5 -right-1.5 px-1.5 rounded-md bg-indigo-600 text-white text-[10px] font-extrabold">
                          ×{s.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clickable Heroes, Equipment & Pets */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
                <div className="text-[11px] font-bold text-slate-500 mb-2">Heroes, Equipment & Pets (Tap any icon)</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {army.heroes.map((h) => (
                    <div
                      key={h.heroId}
                      className="bg-white border border-slate-200 rounded-xl p-2 flex items-center gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenItem({ type: 'entity', id: h.heroId })}
                        className="shrink-0 hover:scale-105 transition cursor-pointer"
                        title="Inspect Hero"
                      >
                        <img
                          src={getEntityImage(h.heroId, 1)}
                          alt={h.heroId}
                          className="w-10 h-10 object-contain"
                        />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {h.eq.map((eqId) => (
                          <button
                            key={eqId}
                            type="button"
                            onClick={() => onOpenItem({ type: 'equipment', id: eqId })}
                            className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 hover:border-purple-400 p-0.5 cursor-pointer transition"
                            title="Inspect Equipment"
                          >
                            <img src={getEquipmentImage(eqId)} alt={eqId} className="w-full h-full object-contain" />
                          </button>
                        ))}
                        {h.pet && attackerTH >= 14 && (
                          <button
                            type="button"
                            onClick={() => onOpenItem({ type: 'entity', id: h.pet })}
                            className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 hover:border-amber-400 p-0.5 cursor-pointer transition"
                            title="Inspect Pet"
                          >
                            <img src={getEntityImage(h.pet, 1)} alt={h.pet} className="w-full h-full object-contain" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Simple Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {army.steps.map((step, i) => (
                <div key={i} className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-xs text-slate-700 flex gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center shrink-0 text-[11px]">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>

            {army.tip && (
              <div className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
                <strong>Tip:</strong> {army.tip}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
