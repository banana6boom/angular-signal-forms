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

export const RACES: readonly Race[] = ['human', 'elf', 'dwarf', 'orc'] as const;
export const CLASSES: readonly HeroClass[] = ['warrior', 'mage', 'rogue', 'paladin'] as const;
export const ORIGINS: readonly Origin[] = ['frost', 'library', 'exile', 'pit', 'star'] as const;
export const STAT_KEYS: readonly (keyof HeroStats)[] = ['strength', 'agility', 'intellect', 'endurance'] as const;

export const RACE_LABELS: Record<Race, string> = {
  human: 'Человек',
  elf:   'Эльф',
  dwarf: 'Гном',
  orc:   'Орк',
};

export const RACE_GLYPHS: Record<Race, string> = {
  human: '☉',
  elf:   '⌬',
  dwarf: '⚒',
  orc:   '☠',
};

export const RACE_BONUS_LABELS: Record<Race, string> = {
  human: 'дети мощёных городов',
  elf:   'дети серебряного леса',
  dwarf: 'сыны глубинной кузни',
  orc:   'родичи разбитых равнин',
};

export const CLASS_LABELS: Record<HeroClass, string> = {
  warrior: 'Воин',
  mage:    'Маг',
  rogue:   'Разбойник',
  paladin: 'Паладин',
};

export const STAT_LABELS: Record<keyof HeroStats, string> = {
  strength:  'Сила',
  agility:   'Ловкость',
  intellect: 'Интеллект',
  endurance: 'Выносливость',
};

export const ORIGIN_LABELS: Record<Origin, string> = {
  frost:   'Рождён в промёрзшей деревне',
  library: 'Вырос в парящих библиотеках',
  exile:   'Изгнан из обсидианового двора',
  pit:     'Закалён в драконьих ямах',
  star:    'Найден под упавшей звездой',
};

export const INITIAL_HERO: Hero = {
  name: '',
  race: 'human',
  heroClass: 'warrior',
  stats: { strength: 3, agility: 3, intellect: 3, endurance: 3 },
  backstory: { origin: 'frost', biography: '' },
};

export function spentPoints(stats: HeroStats): number {
  return stats.strength + stats.agility + stats.intellect + stats.endurance;
}

export function remainingPoints(stats: HeroStats): number {
  return TOTAL_POINTS - spentPoints(stats);
}
