import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-resonance',
  templateUrl: './resonance.component.html',
  styleUrl: './resonance.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResonanceComponent {
  readonly seed = signal(100);

  readonly amplitude = signal(1.5);

  readonly harmonic = computed(() => Math.round(this.seed() * this.amplitude()));

  readonly echo = computed(() => Math.round(this.harmonic() * 1.5));

  readonly rippleVisible = signal(false);

  constructor() {
    effect(() => {
      this.seed();
      this.amplitude();
      this.toggleRipple();
    });
  }

  private toggleRipple() {
    this.rippleVisible.set(true);
    setTimeout(() => this.rippleVisible.set(false), 1500);
  }

  cast(): void {
    this.seed.set(Math.floor(50 + Math.random() * 251));
  }

  onAmplitudeInput(event: Event): void {
    this.amplitude.set(Number((event.target as HTMLInputElement).value));
  }
}
