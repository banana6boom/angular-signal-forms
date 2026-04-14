import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-stat-slider',
  template: `
    <div class="stat-row">
      <div class="label">
        {{ label() }}
        @if (bonus() > 0) {
          <span class="bonus">+{{ bonus() }}</span>
        }
      </div>
      <div class="bar">
        <div class="fill" [style.width.%]="percent()"></div>
      </div>
      <div class="controls">
        <button type="button" (click)="dec()" [disabled]="value() <= minValue()" [attr.aria-label]="'Decrease ' + label()">−</button>
        <span class="value">{{ total() }}</span>
        <button type="button" (click)="inc()" [disabled]="!canIncrement()" [attr.aria-label]="'Increase ' + label()">+</button>
      </div>
    </div>
  `,
  styleUrl: './stat-slider.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatSlider implements FormValueControl<number> {
  readonly value = model<number>(5);

  readonly label = input.required<string>();
  readonly bonus = input<number>(0);
  readonly minValue = input<number>(1);
  readonly maxValue = input<number>(15);
  readonly canIncrement = input<boolean>(true);

  protected readonly total = computed(() => this.value() + this.bonus());
  protected readonly percent = computed(() => (this.total() * 100) / 30);

  protected inc(): void {
    if (this.canIncrement()) this.value.update(v => v + 1);
  }

  protected dec(): void {
    if (this.value() > this.minValue()) this.value.update(v => v - 1);
  }
}
