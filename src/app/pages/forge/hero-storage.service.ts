import { Injectable } from '@angular/core';
import type { Hero } from './hero.model';

const STORAGE_KEY = 'signals-codex.hero';

@Injectable({ providedIn: 'root' })
export class HeroStorageService {
  save(hero: Hero): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hero));
  }

  load(): Hero | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Hero;
    } catch {
      return null;
    }
  }
}
