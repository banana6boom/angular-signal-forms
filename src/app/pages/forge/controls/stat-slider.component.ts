import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-stat-slider',
  template: `
    <div class="stat-row">
      <div class="label">
        {{ label() }}
        @if ((bonus() ?? 0) > 0) {
          <span class="bonus">+{{ bonus() }}</span>
        }
      </div>
      <div class="bar">
        <div class="fill" [style.width.%]="percent()"></div>
      </div>
      <div class="controls">
        <button type="button" (click)="dec()" [disabled]="value() <= (min() ?? 1)" [attr.aria-label]="'Decrease ' + label()">−</button>
        <span class="value">{{ total() }}</span>
        <button type="button" (click)="inc()" [disabled]="!(canIncrement() ?? true)" [attr.aria-label]="'Increase ' + label()">+</button>
      </div>
    </div>
  `,
  styleUrl: './stat-slider.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatSlider implements FormValueControl<number> {
  readonly value = model<number>(5);

  readonly label = input.required<string>();
  readonly bonus = input<number | undefined>(0);
  readonly min = input<number | undefined>(1);
  readonly max = input<number | undefined>(15);
  readonly canIncrement = input<boolean | undefined>(true);

  protected readonly total = computed(() => this.value() + (this.bonus() ?? 0));
  protected readonly percent = computed(() => (this.total() * 100) / 30);

  protected inc(): void {
    if (this.canIncrement() ?? true) this.value.update(v => v + 1);
  }

  protected dec(): void {
    const minVal = this.min() ?? 1;
    if (this.value() > minVal) this.value.update(v => v - 1);
  }
}
