import { describe, it, expect } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { harmonicOf, echoOf, randomSeed } from './resonance.signals';

describe('resonance.signals', () => {
  describe('harmonicOf', () => {
    it('multiplies seed by 1.4 and rounds to int', () => {
      TestBed.runInInjectionContext(() => {
        const seed = signal(60);
        const harmonic = harmonicOf(seed);
        expect(harmonic()).toBe(84);
      });
    });

    it('reacts to seed changes', () => {
      TestBed.runInInjectionContext(() => {
        const seed = signal(60);
        const harmonic = harmonicOf(seed);
        seed.set(100);
        expect(harmonic()).toBe(140);
      });
    });
  });

  describe('echoOf', () => {
    it('combines harmonic with sine modulation', () => {
      TestBed.runInInjectionContext(() => {
        const seed = signal(60);
        const harmonic = harmonicOf(seed);
        const echo = echoOf(seed, harmonic);
        expect(echo()).toBe(76);
      });
    });
  });

  describe('randomSeed', () => {
    it('returns a number in [40, 220]', () => {
      for (let i = 0; i < 100; i++) {
        const v = randomSeed();
        expect(v).toBeGreaterThanOrEqual(40);
        expect(v).toBeLessThanOrEqual(220);
        expect(Number.isInteger(v)).toBe(true);
      }
    });
  });
});
