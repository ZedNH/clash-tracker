// Clean, Visual Clan War Attack Finder Data (TH7 – TH19)

export const SIMPLE_BASE_SHAPES = [
  { id: 'box', name: 'Box / 4 Corners', hint: '4 big square sections', iconEntity: 'wall', iconLvl: 18 },
  { id: 'ring', name: 'Ring / Center TH', hint: 'Town Hall alone in middle', iconEntity: 'tornado_trap', iconLvl: 3 },
  { id: 'diamond', name: 'Spread / Diamond', hint: 'TH on one side, core opposite', iconEntity: 'monolith', iconLvl: 4 },
  { id: 'island', name: 'Island Defenses', hint: 'Infernos alone in open boxes', iconEntity: 'inferno_tower', iconLvl: 11 },
  { id: 'compact', name: 'Tight / Compact', hint: 'Buildings close together', iconEntity: 'scattershot', iconLvl: 6 },
];

export const WAR_ARMIES = [
  {
    id: 'th18_19_dragon_duke_air',
    name: 'RC Spirit Walk + Dragons & Dragon Duke',
    minTH: 18,
    maxTH: 19,
    difficulty: 'Easy',
    bestShapes: ['diamond', 'ring', 'box', 'island'],
    bestInfernos: ['multi', 'single'],
    troops: [
      { id: 'dragon', name: 'Dragon', count: 14 },
      { id: 'balloon', name: 'Balloon', count: 6 },
      { id: 'furnace', name: 'Furnace', count: 1 },
      { id: 'headhunter', name: 'Headhunter', count: 2 },
    ],
    spells: [
      { id: 'invisibility_spell', name: 'Invisibility', count: 8 },
      { id: 'recall_spell', name: 'Recall', count: 1 },
      { id: 'totem_spell', name: 'Totem', count: 2 },
      { id: 'rage_spell', name: 'Rage', count: 1 },
    ],
    siege: { id: 'troop_launcher', name: 'Troop Launcher' },
    heroes: [
      { heroId: 'royal_champion', eq: ['electro_boots', 'rocket_spear'], pet: 'spirit_fox' },
      { heroId: 'dragon_duke', eq: ['fire_heart', 'flame_blower'], pet: 'sneezy' },
      { heroId: 'minion_prince', eq: ['dark_orb', 'dark_crown'], pet: 'phoenix' },
      { heroId: 'grand_warden', eq: ['eternal_tome', 'rage_gem'], pet: 'electro_owl' },
    ],
    steps: [
      'Open with Royal Champion + Spirit Fox + Invisibility spells every 4s to gut a corner defense cluster, then Recall her.',
      'Push all 14 Dragons + Dragon Duke + Minion Prince + Air Warden across the narrowed L-path.',
      'Drop Totem Spells ahead of Firecracker/Super Wizard Towers and place your recalled RC on the final flank.',
    ],
  },
  {
    id: 'root_valk',
    name: 'Root Rider + Valkyrie Overgrowth Smash',
    minTH: 15,
    maxTH: 19,
    difficulty: 'Easy',
    bestShapes: ['box', 'island', 'diamond'],
    bestInfernos: ['multi', 'single'],
    troops: [
      { id: 'root_rider', name: 'Root Rider', count: 7 },
      { id: 'valkyrie', name: 'Valkyrie', count: 10 },
      { id: 'apprentice_warden', name: 'Apprentice', count: 2 },
      { id: 'druid', name: 'Druid', count: 3 },
      { id: 'headhunter', name: 'Headhunter', count: 2 },
    ],
    spells: [
      { id: 'overgrowth_spell', name: 'Overgrowth', count: 2 },
      { id: 'rage_spell', name: 'Rage', count: 2 },
      { id: 'freeze_spell', name: 'Freeze', count: 3 },
      { id: 'poison_spell', name: 'Poison', count: 1 },
    ],
    siege: { id: 'siege_barracks', name: 'Siege Barracks' },
    heroes: [
      { heroId: 'barbarian_king', eq: ['spiky_ball', 'eq_boots'], pet: 'phoenix' },
      { heroId: 'archer_queen', eq: ['action_figure', 'magic_mirror'], pet: 'unicorn' },
      { heroId: 'grand_warden', eq: ['eternal_tome', 'healing_tome'], pet: 'diggy' },
      { heroId: 'royal_champion', eq: ['electro_boots', 'rocket_spear'], pet: 'spirit_fox' },
    ],
    steps: [
      'Drop Siege Barracks on one corner and Royal Champion (Rocket Spear) on the other corner to cut the funnel.',
      'Drop Overgrowth Spell on back-end defenses so your army marches straight into the core.',
      'Send Root Riders, Valkyries, and Heroes in a tight group; pop Eternal + Healing Tome through the Town Hall.',
    ],
  },
  {
    id: 'rc_walk_dragons',
    name: 'RC Spirit Walk + Mass Dragons',
    minTH: 16,
    maxTH: 18,
    difficulty: 'Medium',
    bestShapes: ['diamond', 'ring', 'box', 'island'],
    bestInfernos: ['multi', 'single'],
    troops: [
      { id: 'dragon', name: 'Dragon', count: 13 },
      { id: 'balloon', name: 'Balloon', count: 6 },
      { id: 'headhunter', name: 'Headhunter', count: 1 },
      { id: 'minion', name: 'Minion', count: 2 },
    ],
    spells: [
      { id: 'invisibility_spell', name: 'Invisibility', count: 9 },
      { id: 'recall_spell', name: 'Recall', count: 1 },
      { id: 'rage_spell', name: 'Rage', count: 1 },
    ],
    siege: { id: 'siege_barracks', name: 'Siege Barracks' },
    heroes: [
      { heroId: 'royal_champion', eq: ['electro_boots', 'rocket_spear'], pet: 'spirit_fox' },
      { heroId: 'archer_queen', eq: ['giant_arrow', 'healer_puppet'], pet: 'unicorn' },
      { heroId: 'minion_prince', eq: ['dark_orb', 'henchmen_puppet'], pet: 'phoenix' },
      { heroId: 'grand_warden', eq: ['eternal_tome', 'rage_gem'], pet: 'electro_owl' },
    ],
    steps: [
      'Send Royal Champion + Spirit Fox first. Drop 1 Invisibility every 4 seconds whenever Fox stealth fades, then Recall.',
      'Aim Queen Giant Arrow from an outside building to snipe Air Sweepers or Air Defenses.',
      'Sweep the remaining base with Dragons + Minion Prince + Air Warden and drop recalled RC at the end.',
    ],
  },
  {
    id: 'hydra_blimp',
    name: 'Dragons + Balloon Clone Blimp',
    minTH: 13,
    maxTH: 19,
    difficulty: 'Easy',
    bestShapes: ['ring', 'diamond', 'island'],
    bestInfernos: ['single', 'multi'],
    troops: [
      { id: 'dragon', name: 'Dragon', count: 8 },
      { id: 'dragon_rider', name: 'Dragon Rider', count: 4 },
      { id: 'balloon', name: 'Balloon', count: 8 },
      { id: 'baby_dragon', name: 'Baby Dragon', count: 1 },
    ],
    spells: [
      { id: 'clone_spell', name: 'Clone', count: 2 },
      { id: 'rage_spell', name: 'Rage', count: 1 },
      { id: 'freeze_spell', name: 'Freeze', count: 3 },
    ],
    siege: { id: 'battle_blimp', name: 'Battle Blimp (All Balloons)' },
    heroes: [
      { heroId: 'archer_queen', eq: ['giant_arrow', 'healer_puppet'], pet: 'unicorn' },
      { heroId: 'minion_prince', eq: ['dark_orb', 'henchmen_puppet'], pet: 'phoenix' },
      { heroId: 'grand_warden', eq: ['eternal_tome', 'rage_gem'], pet: 'electro_owl' },
      { heroId: 'royal_champion', eq: ['electro_boots', 'seeking_shield'], pet: 'diggy' },
    ],
    steps: [
      'Fire Queen Giant Arrow across the map to snipe Air Sweepers or Air Defenses.',
      'Send Dragons, Balloons, Air Warden, and Battle Blimp together; pop Eternal Tome before Blimp exits Warden circle.',
      'Drop 2 Clone + 1 Rage right where the Blimp lands on the Town Hall to erase the core instantly!',
    ],
  },
  {
    id: 'fireball_smash',
    name: 'Warden Fireball Smash',
    minTH: 14,
    maxTH: 19,
    difficulty: 'Pro',
    bestShapes: ['compact', 'box'],
    bestInfernos: ['multi', 'single'],
    troops: [
      { id: 'thrower', name: 'Thrower', count: 6 },
      { id: 'root_rider', name: 'Root Rider', count: 3 },
      { id: 'healer', name: 'Healer', count: 5 },
      { id: 'apprentice_warden', name: 'Apprentice', count: 1 },
      { id: 'wall_breaker', name: 'Wall Breaker', count: 4 },
    ],
    spells: [
      { id: 'earthquake_spell', name: 'Earthquake', count: 2 },
      { id: 'invisibility_spell', name: 'Invisibility', count: 4 },
      { id: 'rage_spell', name: 'Rage', count: 2 },
      { id: 'overgrowth_spell', name: 'Overgrowth', count: 1 },
    ],
    siege: { id: 'flame_flinger', name: 'Flame Flinger' },
    heroes: [
      { heroId: 'grand_warden', eq: ['fireball', 'rage_gem'], pet: 'angry_jelly' },
      { heroId: 'barbarian_king', eq: ['spiky_ball', 'eq_boots'], pet: 'phoenix' },
      { heroId: 'archer_queen', eq: ['action_figure', 'magic_mirror'], pet: 'unicorn' },
      { heroId: 'royal_champion', eq: ['electro_boots', 'hog_puppet'], pet: 'spirit_fox' },
    ],
    steps: [
      'Start Grand Warden + 5 Healers on one corner and Flame Flinger on an adjacent corner.',
      'Turn outer trash invisible so Warden Fireball + 2 Earthquake spells blow up a tight core defense cluster.',
      'Merge Root Riders, Throwers, King, and Queen into the Healers and push straight through.',
    ],
  },
  {
    id: 'qc_hybrid',
    name: 'Queen Charge Hybrid (Hogs + Miners)',
    minTH: 11,
    maxTH: 14,
    difficulty: 'Medium',
    bestShapes: ['box', 'diamond', 'island'],
    bestInfernos: ['single', 'multi'],
    troops: [
      { id: 'healer', name: 'Healer', count: 5 },
      { id: 'hog_rider', name: 'Hog Rider', count: 14 },
      { id: 'miner', name: 'Miner', count: 14 },
      { id: 'wall_breaker', name: 'Wall Breaker', count: 4 },
      { id: 'baby_dragon', name: 'Baby Dragon', count: 2 },
    ],
    spells: [
      { id: 'rage_spell', name: 'Rage', count: 3 },
      { id: 'healing_spell', name: 'Heal', count: 2 },
      { id: 'freeze_spell', name: 'Freeze', count: 2 },
      { id: 'poison_spell', name: 'Poison', count: 1 },
    ],
    siege: { id: 'siege_barracks', name: 'Siege Barracks (Hogs)' },
    heroes: [
      { heroId: 'archer_queen', eq: ['frozen_arrow', 'magic_mirror'] },
      { heroId: 'barbarian_king', eq: ['spiky_ball', 'eq_boots'] },
      { heroId: 'grand_warden', eq: ['eternal_tome', 'healing_tome'] },
      { heroId: 'royal_champion', eq: ['hog_puppet', 'haste_vial'] },
    ],
    steps: [
      'Charge Archer Queen + 5 Healers into the Town Hall or Clan Castle section with Rage spells.',
      'Drop King + Siege Barracks on the outside edge to carve a narrow lane.',
      'Send all Hog Riders + Miners + Ground Warden together down the lane and Heal splash zones.',
    ],
  },
  {
    id: 'zap_witches',
    name: 'Zap-Quake Witches + Log Launcher',
    minTH: 10,
    maxTH: 12,
    difficulty: 'Easy',
    bestShapes: ['island', 'box', 'ring', 'diamond'],
    bestInfernos: ['multi', 'single'],
    troops: [
      { id: 'ice_golem', name: 'Ice Golem', count: 3 },
      { id: 'witch', name: 'Witch', count: 14 },
      { id: 'wall_breaker', name: 'Wall Breaker', count: 3 },
      { id: 'wizard', name: 'Wizard', count: 2 },
    ],
    spells: [
      { id: 'lightning_spell', name: 'Lightning', count: 8 },
      { id: 'earthquake_spell', name: 'Earthquake', count: 2 },
      { id: 'freeze_spell', name: 'Freeze', count: 1 },
      { id: 'poison_spell', name: 'Poison', count: 1 },
    ],
    siege: { id: 'log_launcher', name: 'Log Launcher (Yetis)' },
    heroes: [
      { heroId: 'barbarian_king', eq: ['giant_gauntlet', 'eq_boots'] },
      { heroId: 'archer_queen', eq: ['frozen_arrow', 'healer_puppet'] },
      { heroId: 'grand_warden', eq: ['eternal_tome', 'healing_tome'] },
    ],
    steps: [
      'Drop 4 Lightning + 1 Earthquake on each Inferno Tower to destroy both Infernos immediately.',
      'Spread 3 Ice Golems across a flat side with all 14 Witches in a line behind them.',
      'Send Log Launcher + Heroes right up the middle aimed at the Eagle Artillery and Town Hall.',
    ],
  },
  {
    id: 'zap_dragons_low',
    name: 'Zap Dragons + Giant Arrow',
    minTH: 7,
    maxTH: 10,
    difficulty: 'Easy',
    bestShapes: ['compact', 'box', 'ring', 'diamond', 'island'],
    bestInfernos: ['single', 'multi'],
    troops: [
      { id: 'dragon', name: 'Dragon', count: 10 },
      { id: 'balloon', name: 'Balloon', count: 6 },
      { id: 'minion', name: 'Minion', count: 4 },
    ],
    spells: [
      { id: 'lightning_spell', name: 'Lightning', count: 9 },
      { id: 'rage_spell', name: 'Rage', count: 1 },
    ],
    siege: { id: 'battle_blimp', name: 'Battle Blimp (TH10)' },
    heroes: [
      { heroId: 'barbarian_king', eq: ['eq_boots', 'rage_vial'] },
      { heroId: 'archer_queen', eq: ['giant_arrow', 'healer_puppet'] },
      { heroId: 'minion_prince', eq: ['dark_orb', 'henchmen_puppet'] },
    ],
    steps: [
      'Line up Archer Queen on an outside edge so her Giant Arrow destroys 2 Air Defenses across the map.',
      'Drop 3–4 Lightning spells on each remaining Air Defense.',
      'Spread all Dragons + Balloons in a clean line behind the Air Sweeper.',
    ],
  },
];

export function findBestWarArmies({ attackerTH, defenderTH, baseShape, infernoMode }) {
  const thGap = defenderTH - attackerTH;

  const list = WAR_ARMIES.filter((a) => attackerTH >= a.minTH - 1 && attackerTH <= a.maxTH + 1).map((army) => {
    let score = 85;
    let tip = '';

    if (army.bestShapes.includes(baseShape)) score += 10;
    if (army.bestInfernos.includes(infernoMode)) score += 4;

    if (thGap >= 2) {
      if (army.siege.id === 'battle_blimp') {
        score += 10;
        tip = `Enemy is +${thGap} Town Halls higher: Send Battle Blimp inside Warden Eternal Tome to guarantee the Town Hall star first, then clear outer buildings for 50%+.`;
      } else {
        score -= 8;
        tip = `Enemy is +${thGap} Town Halls higher: Consider swapping Siege to a Battle Blimp to secure the Town Hall safely.`;
      }
    } else if (infernoMode === 'single' && defenderTH >= 10) {
      tip = 'Single Infernos lock onto Heroes & Dragons fast — save Freeze or Totem spells for Single Infernos!';
    } else if (baseShape === 'ring') {
      tip = 'Ring Base Tip: Clear one side first so your main troops don’t circle around the outside.';
    }

    return { ...army, score: Math.min(99, score), tip };
  });

  return list.sort((a, b) => b.score - a.score).slice(0, 3);
}
