import {
  ChangeDetectionStrategy, Component, DestroyRef, effect, inject, signal,
} from '@angular/core';
import { harmonicOf, echoOf, randomSeed } from './resonance.signals';

interface LogEntry {
  readonly ts: string;
  readonly value: number;
}

const MAX_LOG = 5;
const PULSE_INTERVAL_MS = 4000;
const RIPPLE_RESET_DELAY_MS = 1700;

@Component({
  selector: 'app-resonance',
  templateUrl: './resonance.component.html',
  styleUrl: './resonance.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResonanceComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly seed = signal<number>(60);
  readonly harmonic = harmonicOf(this.seed);
  readonly echo = echoOf(this.seed, this.harmonic);

  readonly autoPulse = signal<boolean>(true);
  readonly log = signal<readonly LogEntry[]>([]);
  readonly rippleVisible = signal<boolean>(false);

  private pulseInterval: ReturnType<typeof setInterval> | undefined;
  private rippleTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    effect(() => {
      const value = this.seed();
      this.log.update(prev => [
        { ts: this.formatTime(new Date()), value },
        ...prev,
      ].slice(0, MAX_LOG));
      this.triggerRipple();
    });

    effect(() => {
      const enabled = this.autoPulse();
      if (this.pulseInterval) clearInterval(this.pulseInterval);
      if (enabled) {
        this.pulseInterval = setInterval(() => this.cast(), PULSE_INTERVAL_MS);
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.pulseInterval) clearInterval(this.pulseInterval);
      if (this.rippleTimer) clearTimeout(this.rippleTimer);
    });
  }

  cast(): void {
    this.seed.set(randomSeed());
  }

  toggleAuto(): void {
    this.autoPulse.update(v => !v);
  }

  private triggerRipple(): void {
    this.rippleVisible.set(false);
    if (this.rippleTimer) clearTimeout(this.rippleTimer);
    queueMicrotask(() => this.rippleVisible.set(true));
    this.rippleTimer = setTimeout(() => this.rippleVisible.set(false), RIPPLE_RESET_DELAY_MS);
  }

  private formatTime(d: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
}
