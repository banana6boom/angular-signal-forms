import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  resource,
  signal,
  type Signal,
} from '@angular/core';
import {
  form,
  FormField,
  required,
  minLength,
  maxLength,
  validate,
  validateAsync,
  submit,
} from '@angular/forms/signals';
import { CharacterSheet } from './character-sheet.component';
import { RacePicker } from './controls/race-picker.component';
import { StatSlider } from './controls/stat-slider.component';
import { HeroNameService, type NameAvailability } from './hero-name.service';
import { HeroStorageService } from './hero-storage.service';
import {
  CLASSES,
  CLASS_LABELS,
  ORIGINS,
  ORIGIN_LABELS,
  STAT_KEYS,
  STAT_LABELS,
  TOTAL_POINTS,
  INITIAL_HERO,
  RACE_BONUSES,
  remainingPoints,
  type Hero,
  type HeroStats,
} from './hero.model';

@Component({
  selector: 'app-forge',
  imports: [FormField, RacePicker, StatSlider, CharacterSheet],
  templateUrl: './forge.component.html',
  styleUrl: './forge.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgeComponent {
  private readonly nameService = inject(HeroNameService);
  private readonly storage = inject(HeroStorageService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly classes = CLASSES;
  protected readonly classLabels = CLASS_LABELS;
  protected readonly origins = ORIGINS;
  protected readonly originLabels = ORIGIN_LABELS;
  protected readonly statKeys = STAT_KEYS;
  protected readonly statLabels = STAT_LABELS;
  protected readonly totalPoints = TOTAL_POINTS;

  readonly heroModel = signal<Hero>(this.storage.load() ?? structuredClone(INITIAL_HERO));

  readonly heroForm = form(this.heroModel, (path) => {
    required(path.name, { message: 'Нужно имя' });
    minLength(path.name, 2, { message: 'Минимум 2 символа' });

    validateAsync(path.name, {
      params: ({ value }) => value().trim(),
      factory: (nameSignal: Signal<string | undefined>) =>
        resource({
          params: () => nameSignal(),
          loader: async ({
            params: name,
          }): Promise<NameAvailability | undefined> => {
            if (!name) return undefined;
            return this.nameService.checkAvailability(name);
          },
        }),
      onSuccess: (result) =>
        result?.available
          ? null
          : { kind: 'nameTaken', message: 'Это имя уже вписано в хроники' },
      onError: () => ({ kind: 'serverError', message: 'Не удалось проверить имя' }),
    });

    validate(path.stats, ({ value }) => {
      const stats = value();
      const remaining = remainingPoints(stats);
      if (remaining < 0) {
        return { kind: 'overSpent', message: `Потрачено на ${-remaining} больше допустимого` };
      }
      return null;
    });

    required(path.backstory.origin, { message: 'Выберите происхождение' });
    maxLength(path.backstory.biography, 280, { message: 'Не более 280 символов' });
  });

  readonly remaining = computed(() => remainingPoints(this.heroModel().stats));
  readonly canIncrement = computed(() => this.remaining() > 0);

  readonly bonusFor = (key: keyof HeroStats): number =>
    RACE_BONUSES[this.heroModel().race][key] ?? 0;

  readonly biographyLength = computed(() => this.heroModel().backstory.biography.length);

  readonly showSaveBlip = signal(false);
  private blipTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    effect(() => {
      const hero = this.heroModel();
      this.storage.save(hero);
      this.showSaveBlip.set(true);
      if (this.blipTimer) clearTimeout(this.blipTimer);
      this.blipTimer = setTimeout(() => this.showSaveBlip.set(false), 1500);
    });

    this.destroyRef.onDestroy(() => {
      if (this.blipTimer) clearTimeout(this.blipTimer);
    });
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.heroForm, {
      action: async () => {
        const h = this.heroModel();
        alert(`${h.name} — ${CLASS_LABELS[h.heroClass]} — входит в легенду.`);
      },
    });
  }
}
