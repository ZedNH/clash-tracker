// Maps every Clash of Clans entity, Town Hall (1–19), Equipment, and Resource to its real in-game WebP image in /coc/

const BUILDING_FOLDER_BY_ID = {
  town_hall: 'town_hall',
  laboratory: 'laboratory',
  clan_castle: 'clan_castle',
  army_camp: 'army_camp',
  blacksmith: 'blacksmith',
  hero_hall: 'hero_hall',
  pet_house: 'pet_house',
  barracks: 'barracks',
  dark_barracks: 'dark_barracks',
  squad_barracks: 'squad_barracks',
  spell_factory: 'spell_factory',
  dark_spell_factory: 'dark_spell_factory',
  workshop: 'workshop',
  gold_storage: 'gold_storage',
  elixir_storage: 'elixir_storage',
  de_storage: 'dark_elixir_storage',
  gold_mine: 'gold_mine',
  elixir_collector: 'elixir_collector',
  de_drill: 'dark_elixir_drill',
  firespitter: 'firespitter',
  monolith: 'monolith',
  spell_tower: 'spell_tower',
  eagle_artillery: 'eagle_artillery',
  scattershot: 'scattershot',
  inferno_tower: 'inferno_tower',
  ricochet_cannon: 'ricochet_cannon',
  multi_archer_tower: 'multi-archer_tower',
  multi_gear_tower: 'multi-gear_tower',
  super_wizard_tower: 'super_wizard_tower',
  revenge_tower: 'revenge_tower',
  firecracker_tower: 'firecracker_tower',
  spiky_tower: 'spiky_tower',
  x_bow: 'x-bow',
  air_defense: 'air_defense',
  builders_hut: "builder's_hut",
  air_sweeper: 'air_sweeper',
  wizard_tower: 'wizard_tower',
  hidden_tesla: 'hidden_tesla',
  bomb_tower: 'bomb_tower',
  archer_tower: 'archer_tower',
  cannon: 'cannon',
  mortar: 'mortar',
  wall: 'wall',
};

const TRAP_FOLDER_BY_ID = {
  tornado_trap: 'tornado_trap',
  seeking_air_mine: 'seeking_air_mine',
  giant_bomb: 'giant_bomb',
  air_bomb: 'air_bomb',
  skeleton_trap: 'skeleton_trap',
  giga_bomb: 'giga_bomb',
  bomb: 'bomb',
  spring_trap: 'spring_trap',
};

const HERO_IDS = new Set([
  'barbarian_king',
  'archer_queen',
  'grand_warden',
  'royal_champion',
  'minion_prince',
  'dragon_duke',
]);

const PET_IDS = new Set([
  'spirit_fox',
  'phoenix',
  'unicorn',
  'diggy',
  'frosty',
  'angry_jelly',
  'electro_owl',
  'mighty_yak',
  'poison_lizard',
  'lassi',
  'greedy_raven',
  'sneezy',
]);

const SPELL_IDS = new Set([
  'rage_spell',
  'freeze_spell',
  'invisibility_spell',
  'overgrowth_spell',
  'healing_spell',
  'clone_spell',
  'revive_spell',
  'lightning_spell',
  'earthquake_spell',
  'poison_spell',
  'recall_spell',
  'haste_spell',
  'bat_spell',
  'jump_spell',
  'skeleton_spell',
  'totem_spell',
  'ice_block_spell',
  'heroic_spell',
]);

const EQUIPMENT_FILE_BY_ID = {
  spiky_ball: 'spiky_ball',
  eq_boots: 'earthquake_boots',
  giant_gauntlet: 'giant_gauntlet',
  snake_bracelet: 'snake_bracelet',
  rage_vial: 'rage_vial',
  vampstache: 'vampstache',
  magic_mirror: 'magic_mirror',
  action_figure: 'action_figure',
  healer_puppet: 'healer_puppet',
  giant_arrow: 'giant_arrow',
  frozen_arrow: 'frozen_arrow',
  invis_vial: 'invisibility_vial',
  eternal_tome: 'eternal_tome',
  fireball: 'fireball',
  heroic_torch: 'heroic_torch',
  healing_tome: 'healing_tome',
  rage_gem: 'rage_gem',
  life_gem: 'life_gem',
  electro_boots: 'electro_boots',
  rocket_spear: 'rocket_spear',
  hog_puppet: 'hog_rider_puppet',
  haste_vial: 'haste_vial',
  seeking_shield: 'seeking_shield',
  dark_orb: 'dark_orb',
  dark_crown: 'dark_crown',
  meteor_staff: 'meteor_staff',
  henchmen_puppet: 'henchmen_puppet',
  fire_heart: 'fire_heart',
  flame_blower: 'flame_blower',
};

export function getTownHallImage(thLevel) {
  const safeLvl = Math.max(1, Math.min(19, Number(thLevel) || 1));
  return `./coc/buildings/home-village/town_hall/level_${safeLvl}.webp`;
}

export function hasLevelVisuals(entityId) {
  return Boolean(BUILDING_FOLDER_BY_ID[entityId] || TRAP_FOLDER_BY_ID[entityId]);
}

export function getEntityImage(entityId, level = 1) {
  const safeLvl = Math.max(1, Number(level) || 1);

  if (BUILDING_FOLDER_BY_ID[entityId]) {
    const folder = BUILDING_FOLDER_BY_ID[entityId];
    return `./coc/buildings/home-village/${encodeURIComponent(folder)}/level_${safeLvl}.webp`;
  }

  if (TRAP_FOLDER_BY_ID[entityId]) {
    const folder = TRAP_FOLDER_BY_ID[entityId];
    return `./coc/traps/home-village/${folder}/level_${safeLvl}.webp`;
  }

  if (HERO_IDS.has(entityId)) {
    return `./coc/heroes/${entityId}/icon.webp`;
  }

  if (PET_IDS.has(entityId)) {
    return `./coc/pets/${entityId}/icon.webp`;
  }

  if (SPELL_IDS.has(entityId)) {
    return `./coc/spells/${entityId}.webp`;
  }

  return `./coc/troops/${entityId}/icon.webp`;
}

export function getHeroImageByName(heroName) {
  const slug = heroName.toLowerCase().replace(/\s+/g, '_');
  return `./coc/heroes/${slug}/icon.webp`;
}

export function getEquipmentImage(eqId) {
  const file = EQUIPMENT_FILE_BY_ID[eqId] || eqId;
  return `./coc/equipment/${file}.webp`;
}

export function getResourceImage(resourceType) {
  if (resourceType === 'Elixir') return './coc/resources/elixir.webp';
  if (resourceType === 'Dark Elixir') return './coc/resources/dark_elixir.webp';
  if (resourceType === 'Shiny') return './coc/resources/shiny_ore.webp';
  if (resourceType === 'Glowy') return './coc/resources/glowy_ore.webp';
  if (resourceType === 'Starry') return './coc/resources/starry_ore.webp';
  if (resourceType === 'CWL Medals') return './coc/resources/league_medals.webp';
  if (resourceType === 'Raid Medals') return './coc/resources/raid_medals.webp';
  if (resourceType === 'Gems') return './coc/resources/gems.webp';
  return './coc/resources/gold.webp';
}
