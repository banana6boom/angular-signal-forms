import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { HeroNameService } from './hero-name.service';

describe('HeroNameService', () => {
  let service: HeroNameService;

  beforeEach(() => {
    vi.useFakeTimers();
    service = new HeroNameService();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns true (available) for a fresh name', async () => {
    const promise = service.checkAvailability('Lyra');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: true });
  });

  it('returns false (taken) for a known legendary name (case-insensitive)', async () => {
    const promise = service.checkAvailability('aragorn');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: false });
  });

  it('returns false (taken) for "Gandalf"', async () => {
    const promise = service.checkAvailability('Gandalf');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: false });
  });

  it('treats whitespace and casing the same', async () => {
    const promise = service.checkAvailability('  GANDALF  ');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: false });
  });
});
