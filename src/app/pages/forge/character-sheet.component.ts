import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecoRule } from '../../ui/deco-rule.component';
import {
  CLASS_LABELS, RACE_LABELS, STAT_KEYS, STAT_LABELS,
  type Hero, type HeroStats,
} from './hero.model';

@Component({
  selector: 'app-character-sheet',
  imports: [DecoRule],
  templateUrl: './character-sheet.component.html',
  styleUrl: './character-sheet.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterSheet {
  readonly hero = input.required<Hero>();

  protected readonly statKeys = STAT_KEYS;

  protected readonly displayName = computed(() => this.hero().name?.trim() || 'Безымянный');
  protected readonly initial = computed(() => this.displayName().charAt(0).toUpperCase());
  protected readonly raceLabel = computed(() => RACE_LABELS[this.hero().race]);
  protected readonly classLabel = computed(() => CLASS_LABELS[this.hero().heroClass]);

  protected readonly backstoryPreview = computed(() => {
    const h = this.hero();
    const written = h.backstory.biography?.trim();
    if (written) {
      return written.length > 160 ? written.slice(0, 157) + '…' : written;
    }
    return `Летопись ${this.displayName()} ещё не написана.`;
  });

  protected statValue(key: keyof HeroStats): number {
    return this.hero().stats[key];
  }

  protected statPercent(key: keyof HeroStats): number {
    return Math.min(100, this.statValue(key) * 10);
  }

  protected statShort(key: keyof HeroStats): string {
    return STAT_LABELS[key].slice(0, 3).toUpperCase();
  }
}
