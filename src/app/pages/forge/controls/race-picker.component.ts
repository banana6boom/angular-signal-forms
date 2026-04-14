import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { RACES, RACE_LABELS, RACE_GLYPHS, RACE_BONUS_LABELS, type Race } from '../hero.model';

@Component({
  selector: 'app-race-picker',
  templateUrl: './race-picker.component.html',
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
