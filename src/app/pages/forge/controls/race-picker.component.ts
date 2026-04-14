import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { RACES, RACE_LABELS, RACE_GLYPHS, RACE_BONUS_LABELS, type Race } from '../hero.model';

@Component({
  selector: 'app-race-picker',
  template: `
    <div class="race-grid" role="radiogroup" aria-label="Race">
      @for (race of races; track race) {
        <button
          type="button"
          role="radio"
          class="race-card"
          [attr.data-selected]="race === value()"
          [attr.aria-checked]="race === value()"
          (click)="value.set(race)"
          (keydown.enter)="value.set(race)"
          (keydown.space)="value.set(race); $event.preventDefault()"
        >
          <div class="glyph" aria-hidden="true">{{ glyphs[race] }}</div>
          <div class="name">{{ labels[race] }}</div>
          <div class="bonus">{{ bonuses[race] }}</div>
        </button>
      }
    </div>
  `,
  styleUrl: './race-picker.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RacePicker implements FormValueControl<Race> {
  readonly value = model<Race>('human');

  protected readonly races = RACES;
  protected readonly labels = RACE_LABELS;
  protected readonly glyphs = RACE_GLYPHS;
  protected readonly bonuses = RACE_BONUS_LABELS;
}
