import { describe, it, expect, beforeEach } from 'vitest';
import { HeroStorageService } from './hero-storage.service';
import { INITIAL_HERO, type Hero } from './hero.model';

describe('HeroStorageService', () => {
  let service: HeroStorageService;

  beforeEach(() => {
    localStorage.clear();
    service = new HeroStorageService();
  });

  it('returns null when no hero is stored', () => {
    expect(service.load()).toBeNull();
  });

  it('round-trips a hero through save/load', () => {
    const hero: Hero = { ...INITIAL_HERO, name: 'Lyra' };
    service.save(hero);
    expect(service.load()).toEqual(hero);
  });

  it('returns null on corrupted JSON', () => {
    localStorage.setItem('signals-codex.hero', '{not valid json');
    expect(service.load()).toBeNull();
  });
});
