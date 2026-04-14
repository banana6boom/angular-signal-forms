import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CharacterSheet } from './character-sheet.component';
import { RacePicker } from './controls/race-picker.component';
import { StatSlider } from './controls/stat-slider.component';
import {
  CLASSES,
  CLASS_LABELS,
  ORIGINS,
  ORIGIN_LABELS,
  STAT_KEYS,
  STAT_LABELS,
  TOTAL_POINTS,
  INITIAL_HERO,
  type Hero,
} from './hero.model';

@Component({
  selector: 'app-forge',
  imports: [RacePicker, StatSlider, CharacterSheet],
  templateUrl: './forge.component.html',
  styleUrl: './forge.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgeComponent {
  protected readonly classes = CLASSES;
  protected readonly classLabels = CLASS_LABELS;
  protected readonly origins = ORIGINS;
  protected readonly originLabels = ORIGIN_LABELS;
  protected readonly statKeys = STAT_KEYS;
  protected readonly statLabels = STAT_LABELS;
  protected readonly totalPoints = TOTAL_POINTS;

  readonly heroModel = signal<Hero>(structuredClone(INITIAL_HERO));
}
