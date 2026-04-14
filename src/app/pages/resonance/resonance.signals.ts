import { computed, type Signal } from '@angular/core';

export function harmonicOf(seed: Signal<number>): Signal<number> {
  return computed(() => Math.round(seed() * 1.4));
}

export function echoOf(seed: Signal<number>, harmonic: Signal<number>): Signal<number> {
  return computed(() => Math.round(harmonic() + Math.sin(seed() / 10) * 30));
}

export function randomSeed(): number {
  return Math.floor(40 + Math.random() * 181);
}
