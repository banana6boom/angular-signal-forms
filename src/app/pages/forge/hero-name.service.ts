import { Injectable } from '@angular/core';

const LEGENDARY_NAMES: ReadonlySet<string> = new Set([
  'aragorn',
  'gandalf',
  'frodo',
  'legolas',
  'gimli',
  'arthur',
  'merlin',
  'lyra stormbloom',
]);

const FAKE_LATENCY_MS = 600;

export interface NameAvailability {
  readonly available: boolean;
}

@Injectable({ providedIn: 'root' })
export class HeroNameService {
  checkAvailability(name: string): Promise<NameAvailability> {
    const normalized = name.trim().toLowerCase();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ available: !LEGENDARY_NAMES.has(normalized) });
      }, FAKE_LATENCY_MS);
    });
  }
}
