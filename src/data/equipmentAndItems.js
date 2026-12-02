// Hero Equipment & Exact Blacksmith Ore Cost Tables

export const COMMON_ORE_TABLE = {
  1:  { shiny: 0,    glowy: 0,   starry: 0 },
  2:  { shiny: 120,  glowy: 0,   starry: 0 },
  3:  { shiny: 240,  glowy: 20,  starry: 0 },
  4:  { shiny: 400,  glowy: 0,   starry: 0 },
  5:  { shiny: 600,  glowy: 0,   starry: 0 },
  6:  { shiny: 840,  glowy: 100, starry: 0 },
  7:  { shiny: 1120, glowy: 0,   starry: 0 },
  8:  { shiny: 1440, glowy: 0,   starry: 0 },
  9:  { shiny: 1800, glowy: 200, starry: 0 },
  10: { shiny: 1900, glowy: 0,   starry: 0 },
  11: { shiny: 2000, glowy: 0,   starry: 0 },
  12: { shiny: 2100, glowy: 400, starry: 0 },
  13: { shiny: 2200, glowy: 0,   starry: 0 },
  14: { shiny: 2300, glowy: 0,   starry: 0 },
  15: { shiny: 2400, glowy: 600, starry: 0 },
  16: { shiny: 2500, glowy: 0,   starry: 0 },
  17: { shiny: 2600, glowy: 0,   starry: 0 },
  18: { shiny: 2700, glowy: 600, starry: 0 },
};

export const EPIC_ORE_TABLE = {
  1:  { shiny: 0,    glowy: 0,   starry: 0 },
  2:  { shiny: 120,  glowy: 0,   starry: 0 },
  3:  { shiny: 240,  glowy: 20,  starry: 0 },
  4:  { shiny: 400,  glowy: 0,   starry: 0 },
  5:  { shiny: 600,  glowy: 0,   starry: 0 },
  6:  { shiny: 840,  glowy: 100, starry: 0 },
  7:  { shiny: 1120, glowy: 0,   starry: 0 },
  8:  { shiny: 1440, glowy: 0,   starry: 0 },
  9:  { shiny: 1800, glowy: 200, starry: 10 },
  10: { shiny: 1900, glowy: 0,   starry: 0 },
  11: { shiny: 2000, glowy: 0,   starry: 0 },
  12: { shiny: 2100, glowy: 400, starry: 20 },
  13: { shiny: 2200, glowy: 0,   starry: 0 },
  14: { shiny: 2300, glowy: 0,   starry: 0 },
  15: { shiny: 2400, glowy: 600, starry: 30 },
  16: { shiny: 2500, glowy: 0,   starry: 0 },
  17: { shiny: 2600, glowy: 0,   starry: 0 },
  18: { shiny: 2700, glowy: 600, starry: 50 },
  19: { shiny: 2800, glowy: 0,   starry: 0 },
  20: { shiny: 2900, glowy: 0,   starry: 0 },
  21: { shiny: 3000, glowy: 600, starry: 100 },
  22: { shiny: 3100, glowy: 0,   starry: 0 },
  23: { shiny: 3200, glowy: 0,   starry: 0 },
  24: { shiny: 3300, glowy: 600, starry: 120 },
  25: { shiny: 3400, glowy: 0,   starry: 0 },
  26: { shiny: 3500, glowy: 0,   starry: 0 },
  27: { shiny: 3600, glowy: 600, starry: 150 },
};

export const HERO_EQUIPMENT = [
  // Barbarian King
  { id: 'spiky_ball', dataId: 90000032, hero: 'Barbarian King', name: 'Spiky Ball', rarity: 'Epic', tier: 'S', sweetSpot: 21, pairWith: 'Earthquake Boots', desc: 'Bounces across up to 8 defenses & buildings — instant funnel or core clear.' },
  { id: 'eq_boots', dataId: 90000003, hero: 'Barbarian King', name: 'Earthquake Boots', rarity: 'Common', tier: 'S', sweetSpot: 15, pairWith: 'Spiky Ball', desc: 'Breaks open a huge radius of walls instantly + deals % HP building damage.' },
  { id: 'snake_bracelet', dataId: 90000044, hero: 'Barbarian King', name: 'Snake Bracelet', rarity: 'Epic', tier: 'A', sweetSpot: 21, pairWith: 'Spiky Ball', desc: 'Summons swarms of agile Snakes as the King takes damage.' },
  { id: 'giant_gauntlet', dataId: 90000008, hero: 'Barbarian King', name: 'Giant Gauntlet', rarity: 'Epic', tier: 'A', sweetSpot: 21, pairWith: 'Rage Vial', desc: 'Damage reduction + splash melee cleave inside heavy cores.' },
  { id: 'rage_vial', dataId: 90000002, hero: 'Barbarian King', name: 'Rage Vial', rarity: 'Common', tier: 'A', sweetSpot: 15, pairWith: 'Giant Gauntlet', desc: 'Fast speed & burst damage boost.' },

  // Archer Queen
  { id: 'action_figure', dataId: 90000045, hero: 'Archer Queen', name: 'Action Figure', rarity: 'Epic', tier: 'S', sweetSpot: 21, pairWith: 'Magic Mirror', desc: 'Spawns a massive Giant Giant tank right in front of the Queen + stealth!' },
  { id: 'magic_mirror', dataId: 90000036, hero: 'Archer Queen', name: 'Magic Mirror', rarity: 'Epic', tier: 'S', sweetSpot: 18, pairWith: 'Action Figure / Healer Puppet', desc: 'Lvl 18 unlocks the 2nd Queen clone for triple Queen burst DPS.' },
  { id: 'giant_arrow', dataId: 90000012, hero: 'Archer Queen', name: 'Giant Arrow', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Healer Puppet', desc: 'Pierces the entire map to snipe Air Sweepers, Air Defenses & Invis Towers.' },
  { id: 'healer_puppet', dataId: 90000013, hero: 'Archer Queen', name: 'Healer Puppet', rarity: 'Common', tier: 'S', sweetSpot: 15, pairWith: 'Giant Arrow / Magic Mirror', desc: 'Spawns 3 free Healers (42 camp space value!) + passive self-regen.' },
  { id: 'frozen_arrow', dataId: 90000019, hero: 'Archer Queen', name: 'Frozen Arrow', rarity: 'Epic', tier: 'A', sweetSpot: 21, pairWith: 'Magic Mirror', desc: 'Slows every target the Queen shoots.' },

  // Grand Warden
  { id: 'eternal_tome', dataId: 90000014, hero: 'Grand Warden', name: 'Eternal Tome', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Healing Tome / Rage Gem', desc: 'Makes all surrounding troops completely invincible for up to 8.2s.' },
  { id: 'fireball', dataId: 90000022, hero: 'Grand Warden', name: 'Fireball', rarity: 'Epic', tier: 'S', sweetSpot: 24, pairWith: 'Rage Gem', desc: 'Launches a 6-tile nuclear blast at the nearest defense.' },
  { id: 'healing_tome', dataId: 90000017, hero: 'Grand Warden', name: 'Healing Tome', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Eternal Tome', desc: 'Heals your entire army inside the Warden aura.' },
  { id: 'rage_gem', dataId: 90000016, hero: 'Grand Warden', name: 'Rage Gem', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Fireball / Eternal Tome', desc: 'Permanent passive +50% damage boost aura for surrounding units.' },
  { id: 'heroic_torch', dataId: 90000038, hero: 'Grand Warden', name: 'Heroic Torch', rarity: 'Epic', tier: 'A', sweetSpot: 21, pairWith: 'Eternal Tome', desc: 'Lets ground troops phase straight through walls with speed & damage reduction.' },

  // Royal Champion
  { id: 'electro_boots', dataId: 90000042, hero: 'Royal Champion', name: 'Electro Boots', rarity: 'Epic', tier: 'S', sweetSpot: 21, pairWith: 'Rocket Spear / Haste Vial', desc: 'Passive electric aura melts skeletons & defenses during Spirit Fox Invis walks.' },
  { id: 'rocket_spear', dataId: 90000034, hero: 'Royal Champion', name: 'Rocket Spear', rarity: 'Epic', tier: 'S', sweetSpot: 18, pairWith: 'Electro Boots', desc: 'Gives RC 10-tile sniper shots that outrange X-Bows & Infernos.' },
  { id: 'hog_puppet', dataId: 90000020, hero: 'Royal Champion', name: 'Hog Rider Puppet', rarity: 'Common', tier: 'A', sweetSpot: 15, pairWith: 'Haste Vial', desc: 'Brief invisibility + summons a pack of Hog Riders to tank.' },
  { id: 'haste_vial', dataId: 90000021, hero: 'Royal Champion', name: 'Haste Vial', rarity: 'Common', tier: 'A', sweetSpot: 15, pairWith: 'Electro Boots', desc: 'Supercharges Royal Champion attack & movement speed.' },

  // Minion Prince
  { id: 'dark_orb', dataId: 90000040, hero: 'Minion Prince', name: 'Dark Orb', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Dark Crown / Henchmen Puppet', desc: 'Fires a wide wave slowing defenses & heroes by 50% for up to 18s.' },
  { id: 'dark_crown', dataId: 90000046, hero: 'Minion Prince', name: 'Dark Crown', rarity: 'Epic', tier: 'S', sweetSpot: 21, pairWith: 'Dark Orb', desc: 'Scales Minion Prince HP & attack power massively as friendly troops fall.' },
  { id: 'meteor_staff', dataId: 90000048, hero: 'Minion Prince', name: 'Meteor Staff', rarity: 'Epic', tier: 'A', sweetSpot: 21, pairWith: 'Dark Orb', desc: 'Rains meteors down onto nearby defenses passively during air attacks.' },
  { id: 'henchmen_puppet', dataId: 90000039, hero: 'Minion Prince', name: 'Henchmen Puppet', rarity: 'Common', tier: 'A', sweetSpot: 15, pairWith: 'Dark Orb', desc: '1s stealth + 2 flying Henchmen that absorb Seeking Air Mines.' },

  // Dragon Duke (TH18–19)
  { id: 'fire_heart', dataId: 90000050, hero: 'Dragon Duke', name: 'Fire Heart', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Flame Blower', desc: 'Unleashes fiery self-healing & explosive splash burst on Dragon Duke.' },
  { id: 'flame_blower', dataId: 90000051, hero: 'Dragon Duke', name: 'Flame Blower', rarity: 'Common', tier: 'S', sweetSpot: 18, pairWith: 'Fire Heart', desc: 'Scorches a wide cone of defenses ahead of Dragon Duke.' },
];

export function calculateOreCost(rarity, currentLvl, targetLvl) {
  const table = rarity === 'Epic' ? EPIC_ORE_TABLE : COMMON_ORE_TABLE;
  const maxCap = rarity === 'Epic' ? 27 : 18;
  const from = Math.max(1, Math.min(maxCap, currentLvl));
  const to = Math.max(from, Math.min(maxCap, targetLvl));

  let shiny = 0;
  let glowy = 0;
  let starry = 0;

  for (let lvl = from + 1; lvl <= to; lvl++) {
    const cost = table[lvl] || { shiny: 0, glowy: 0, starry: 0 };
    shiny += cost.shiny;
    glowy += cost.glowy;
    starry += cost.starry;
  }

  return { shiny, glowy, starry };
}
