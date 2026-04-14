export type Race = 'human' | 'elf' | 'dwarf' | 'orc';
export type HeroClass = 'warrior' | 'mage' | 'rogue' | 'paladin';
export type Origin = 'frost' | 'library' | 'exile' | 'pit' | 'star';

export interface HeroStats {
  strength: number;
  agility: number;
  intellect: number;
  endurance: number;
}

export interface HeroBackstory {
  origin: Origin;
  biography: string;
}

export interface Hero {
  name: string;
  race: Race;
  heroClass: HeroClass;
  stats: HeroStats;
  backstory: HeroBackstory;
}

export const TOTAL_POINTS = 20;
export const MIN_STAT = 1;

export const RACES: readonly Race[] = ['human', 'elf', 'dwarf', 'orc'] as const;
export const CLASSES: readonly HeroClass[] = ['warrior', 'mage', 'rogue', 'paladin'] as const;
export const ORIGINS: readonly Origin[] = ['frost', 'library', 'exile', 'pit', 'star'] as const;
export const STAT_KEYS: readonly (keyof HeroStats)[] = ['strength', 'agility', 'intellect', 'endurance'] as const;

export const RACE_LABELS: Record<Race, string> = {
  human: 'Human',
  elf:   'Elf',
  dwarf: 'Dwarf',
  orc:   'Orc',
};

export const RACE_GLYPHS: Record<Race, string> = {
  human: '☉',
  elf:   '⌬',
  dwarf: '⚒',
  orc:   '☠',
};

export const RACE_BONUSES: Record<Race, Partial<HeroStats>> = {
  human: { strength: 1, agility: 1, intellect: 1, endurance: 1 },
  elf:   { agility: 3, intellect: 2 },
  dwarf: { strength: 2, endurance: 3 },
  orc:   { strength: 3, endurance: 2 },
};

export const RACE_BONUS_LABELS: Record<Race, string> = {
  human: '+1 all',
  elf:   '+3 agi · +2 int',
  dwarf: '+2 str · +3 end',
  orc:   '+3 str · +2 end',
};

export const CLASS_LABELS: Record<HeroClass, string> = {
  warrior: 'Warrior',
  mage:    'Mage',
  rogue:   'Rogue',
  paladin: 'Paladin',
};

export const STAT_LABELS: Record<keyof HeroStats, string> = {
  strength:  'Strength',
  agility:   'Agility',
  intellect: 'Intellect',
  endurance: 'Endurance',
};

export const ORIGIN_LABELS: Record<Origin, string> = {
  frost:   'Born in a frost-bitten village',
  library: 'Raised in the floating libraries',
  exile:   'Exiled from the obsidian court',
  pit:     'Forged in the dragon-pits',
  star:    'Found beneath a fallen star',
};

export const RACE_LORE: Record<Race, string> = {
  human: 'children of the cobbled cities',
  elf:   'children of the silver wood',
  dwarf: 'sons of the deep forge',
  orc:   'kin of the broken plains',
};

export const ORIGIN_ACTIONS: Record<Origin, string> = {
  frost:   'who survived the longest winter',
  library: 'who read the forbidden chapter',
  exile:   'who returned from the obsidian court',
  pit:     'who wrestled the dragon and lived',
  star:    'who fell from the night sky as a child',
};

export const INITIAL_HERO: Hero = {
  name: '',
  race: 'human',
  heroClass: 'warrior',
  stats: { strength: 5, agility: 5, intellect: 5, endurance: 5 },
  backstory: { origin: 'frost', biography: '' },
};

export function totalStat(base: number, race: Race, key: keyof HeroStats): number {
  return base + (RACE_BONUSES[race][key] ?? 0);
}

export function spentPoints(stats: HeroStats): number {
  return stats.strength + stats.agility + stats.intellect + stats.endurance;
}

export function remainingPoints(stats: HeroStats): number {
  return TOTAL_POINTS - spentPoints(stats);
}
