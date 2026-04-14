import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-stat-slider',
  templateUrl: './stat-slider.component.html',
  styleUrl: './stat-slider.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatSlider implements FormValueControl<number> {
  readonly value = model<number>(0);

  readonly label = input.required<string>();

  protected readonly percent = computed(() => (this.value() * 100) / 10);

  protected inc(): void {
    this.value.update(v => v + 1);
  }

  protected dec(): void {
    if (this.value() > 0) this.value.update(v => v - 1);
  }
}
