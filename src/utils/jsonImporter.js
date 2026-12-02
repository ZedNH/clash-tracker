import { COC_ENTITIES, MAX_TH, generatePresetLevels } from '../data/cocData';
import { HERO_EQUIPMENT } from '../data/equipmentAndItems';

export function parseCoCJsonExport(rawText) {
  let data;
  try {
    data = JSON.parse(rawText.trim());
  } catch {
    throw new Error('Invalid JSON format. In Clash of Clans, go to Settings -> More Settings -> Data Export -> Copy, then paste here.');
  }

  if (!data || typeof data !== 'object') {
    throw new Error('JSON must be an object exported from Clash of Clans.');
  }

  let detectedTH = Number(data.th || data.townHallLevel || 0);
  const allHomeArrays = [
    ...(Array.isArray(data.buildings) ? data.buildings : []),
    ...(Array.isArray(data.traps) ? data.traps : []),
    ...(Array.isArray(data.heroes) ? data.heroes : []),
    ...(Array.isArray(data.units) ? data.units : []),
    ...(Array.isArray(data.spells) ? data.spells : []),
    ...(Array.isArray(data.siege_machines) ? data.siege_machines : []),
    ...(Array.isArray(data.pets) ? data.pets : []),
  ];

  const thEntry = (Array.isArray(data.buildings) ? data.buildings : []).find(
    (b) => Number(b.data) === 1000001
  );
  if (thEntry && Number(thEntry.lvl) >= 1 && Number(thEntry.lvl) <= MAX_TH) {
    detectedTH = Number(thEntry.lvl);
  }

  if (!detectedTH || detectedTH < 1 || detectedTH > MAX_TH) {
    detectedTH = 16;
  }

  const groupedByDataId = new Map();
  for (const item of allHomeArrays) {
    const id = Number(item.data);
    const lvl = Number(item.lvl || item.level || 0);
    const cnt = Number(item.cnt || 1);
    if (!id || lvl <= 0) continue;

    if (!groupedByDataId.has(id)) {
      groupedByDataId.set(id, { totalWeightedLvl: 0, totalCnt: 0 });
    }
    const g = groupedByDataId.get(id);
    g.totalWeightedLvl += lvl * cnt;
    g.totalCnt += cnt;
  }

  const baseLevels = generatePresetLevels(detectedTH, 'prev_max');
  let matchedEntities = 0;

  for (const entity of COC_ENTITIES) {
    const thMax = entity.maxLvlByTH[detectedTH - 1] || 0;
    if (thMax === 0) {
      baseLevels[entity.id] = 0;
      continue;
    }

    if (entity.dataId && groupedByDataId.has(entity.dataId)) {
      const g = groupedByDataId.get(entity.dataId);
      const avgLvl = Math.floor(g.totalWeightedLvl / Math.max(1, g.totalCnt));
      baseLevels[entity.id] = Math.min(thMax, Math.max(0, avgLvl));
      matchedEntities++;
    } else if (data.buildings || data.heroes || data.units) {
      baseLevels[entity.id] = 0;
    }
  }

  const equipmentLevels = {};
  if (Array.isArray(data.equipment)) {
    const eqById = new Map();
    for (const eq of data.equipment) {
      eqById.set(Number(eq.data), Number(eq.lvl || 1));
    }
    for (const item of HERO_EQUIPMENT) {
      if (item.dataId && eqById.has(item.dataId)) {
        equipmentLevels[item.id] = eqById.get(item.dataId);
      }
    }
  }

  return {
    playerTag: data.tag || '#CLASH',
    th: detectedTH,
    levels: baseLevels,
    equipmentLevels,
    matchedEntities,
  };
}

export function createSampleCoCExportJson() {
  return JSON.stringify(
    {
      tag: '#2PP9Q8YJ',
      timestamp: 1764700000,
      buildings: [
        { data: 1000001, lvl: 18 },
        { data: 1000007, lvl: 16 },
        { data: 1000014, lvl: 14 },
        { data: 1000000, lvl: 13, cnt: 4 },
        { data: 1000070, lvl: 9 },
        { data: 1000071, lvl: 12 },
        { data: 1000068, lvl: 11 },
        { data: 1000091, lvl: 1, cnt: 2 },
        { data: 1000092, lvl: 1 },
        { data: 1000089, lvl: 2, cnt: 2 },
        { data: 1000077, lvl: 4 },
        { data: 1000072, lvl: 3, cnt: 2 },
        { data: 1000067, lvl: 6, cnt: 2 },
        { data: 1000027, lvl: 11, cnt: 3 },
        { data: 1000084, lvl: 3, cnt: 3 },
        { data: 1000085, lvl: 3, cnt: 3 },
        { data: 1000021, lvl: 12, cnt: 4 },
        { data: 1000012, lvl: 15, cnt: 4 },
        { data: 1000010, lvl: 18, cnt: 325 },
      ],
      heroes: [
        { data: 28000000, lvl: 102 },
        { data: 28000001, lvl: 105 },
        { data: 28000002, lvl: 78 },
        { data: 28000004, lvl: 51 },
        { data: 28000006, lvl: 91 },
        { data: 28000007, lvl: 15 },
      ],
      pets: [
        { data: 73000010, lvl: 10 },
        { data: 73000009, lvl: 10 },
        { data: 73000003, lvl: 15 },
        { data: 73000013, lvl: 5 },
      ],
      units: [
        { data: 4000110, lvl: 3 },
        { data: 4000012, lvl: 11 },
        { data: 4000008, lvl: 12 },
        { data: 4000005, lvl: 12 },
      ],
      spells: [
        { data: 26000002, lvl: 6 },
        { data: 26000005, lvl: 7 },
        { data: 26000035, lvl: 4 },
        { data: 26000070, lvl: 4 },
      ],
    },
    null,
    2
  );
}
