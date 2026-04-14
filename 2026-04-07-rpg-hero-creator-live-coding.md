# Live Coding: Генератор персонажа RPG на Angular Signal Forms

## Обзор

Это пошаговый план live coding для открытого урока OTUS. За ~25 минут создаём Angular-компонент «Генератор персонажа RPG», демонстрируя Signal Forms API (Angular 21).

**Технологии:** Angular 21, `@angular/forms/signals`, standalone components, signals

**Что покажем:**
- `signal()` — модель персонажа
- `form()` + `FormField` — биндинг формы
- `computed()` — оставшиеся очки, итоговые характеристики
- `linkedSignal()` — бонусы расы
- `validate()` — кастомная валидация
- `effect()` — автосохранение в localStorage

---

## Подготовка: StackBlitz-проект

Создать Angular 21 проект на StackBlitz с готовым каркасом. Спикер начинает с пустого компонента, но CSS и HTML-каркас уже готовы (чтобы не тратить время на вёрстку).

### Структура проекта

```
src/
├── app/
│   ├── app.component.ts          # Root — просто рендерит HeroCreator
│   ├── hero-creator/
│   │   ├── hero-creator.component.ts    # Основной компонент (пустой — заполняем live)
│   │   ├── hero-creator.component.html  # HTML-каркас (готов)
│   │   └── hero-creator.component.css   # Стили (готовы)
│   └── models/
│       └── hero.model.ts          # Интерфейсы и константы (готовы)
├── styles.css                     # Глобальные стили
└── main.ts
```

---

## Файлы, готовые заранее

### 1. `src/app/models/hero.model.ts`

```typescript
export interface HeroStats {
  strength: number;
  agility: number;
  intellect: number;
  endurance: number;
}

export interface HeroData {
  name: string;
  race: Race;
  heroClass: HeroClass;
  stats: HeroStats;
}

export type Race = 'human' | 'elf' | 'dwarf' | 'orc';
export type HeroClass = 'warrior' | 'mage' | 'rogue' | 'paladin';

export const TOTAL_POINTS = 20;

export const RACE_BONUSES: Record<Race, Partial<HeroStats>> = {
  human:  { strength: 1, agility: 1, intellect: 1, endurance: 1 },
  elf:    { agility: 3, intellect: 2 },
  dwarf:  { strength: 2, endurance: 3 },
  orc:    { strength: 3, endurance: 2 },
};

export const RACE_LABELS: Record<Race, string> = {
  human: 'Человек',
  elf: 'Эльф',
  dwarf: 'Гном',
  orc: 'Орк',
};

export const CLASS_LABELS: Record<HeroClass, string> = {
  warrior: 'Воин',
  mage: 'Маг',
  rogue: 'Разбойник',
  paladin: 'Паладин',
};

export const STAT_LABELS: Record<keyof HeroStats, string> = {
  strength: 'Сила',
  agility: 'Ловкость',
  intellect: 'Интеллект',
  endurance: 'Выносливость',
};

export const INITIAL_HERO: HeroData = {
  name: '',
  race: 'human',
  heroClass: 'warrior',
  stats: {
    strength: 5,
    agility: 5,
    intellect: 5,
    endurance: 5,
  },
};
```

### 2. `src/app/hero-creator/hero-creator.component.css`

```css
:host {
  display: block;
  max-width: 640px;
  margin: 2rem auto;
  font-family: 'Segoe UI', sans-serif;
}

.hero-card {
  background: #1a1a2e;
  border-radius: 16px;
  padding: 2rem;
  color: #eee;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

h2 {
  margin: 0 0 1.5rem;
  font-size: 1.8rem;
  background: linear-gradient(90deg, #e94560, #c850c0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.form-group {
  margin-bottom: 1.25rem;
}

label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.85rem;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

input[type="text"] {
  width: 100%;
  padding: 0.6rem 0.8rem;
  background: #16213e;
  border: 2px solid #0f3460;
  border-radius: 8px;
  color: #eee;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

input[type="text"]:focus {
  border-color: #e94560;
}

select {
  width: 100%;
  padding: 0.6rem 0.8rem;
  background: #16213e;
  border: 2px solid #0f3460;
  border-radius: 8px;
  color: #eee;
  font-size: 1rem;
  outline: none;
  cursor: pointer;
  box-sizing: border-box;
}

.stats-grid {
  display: grid;
  gap: 0.75rem;
}

.stat-row {
  display: grid;
  grid-template-columns: 120px 1fr auto;
  align-items: center;
  gap: 0.75rem;
}

.stat-name {
  font-weight: 600;
  font-size: 0.95rem;
}

.stat-bar-wrapper {
  height: 24px;
  background: #16213e;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
}

.stat-bar {
  height: 100%;
  border-radius: 12px;
  transition: width 0.3s ease;
  min-width: 4px;
}

.stat-bar.strength { background: linear-gradient(90deg, #e94560, #ff6b6b); }
.stat-bar.agility { background: linear-gradient(90deg, #00b894, #55efc4); }
.stat-bar.intellect { background: linear-gradient(90deg, #6c5ce7, #a29bfe); }
.stat-bar.endurance { background: linear-gradient(90deg, #e17055, #fab1a0); }

.stat-controls {
  display: flex;
  gap: 0.4rem;
  align-items: center;
}

.stat-controls button {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: #0f3460;
  color: #eee;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.stat-controls button:hover:not(:disabled) {
  background: #e94560;
}

.stat-controls button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.stat-value {
  min-width: 20px;
  text-align: center;
  font-weight: 700;
  font-size: 0.95rem;
}

.points-remaining {
  text-align: center;
  margin: 1rem 0;
  padding: 0.6rem;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
}

.points-remaining.ok {
  background: rgba(0, 184, 148, 0.15);
  color: #55efc4;
}

.points-remaining.over {
  background: rgba(233, 69, 96, 0.15);
  color: #ff6b6b;
}

.bonus-badge {
  font-size: 0.75rem;
  color: #55efc4;
  margin-left: 0.25rem;
}

.error {
  color: #ff6b6b;
  font-size: 0.8rem;
  margin-top: 0.3rem;
}

.submit-btn {
  width: 100%;
  padding: 0.8rem;
  margin-top: 1.5rem;
  border: none;
  border-radius: 10px;
  background: linear-gradient(90deg, #e94560, #c850c0);
  color: white;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s;
}

.submit-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.submit-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.save-indicator {
  text-align: center;
  font-size: 0.8rem;
  color: #55efc4;
  margin-top: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s;
}

.save-indicator.visible {
  opacity: 1;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
```

### 3. `src/app/hero-creator/hero-creator.component.html`

Этот файл тоже готов заранее, но спикер будет его постепенно «раскомментировать» по мере продвижения live coding:

```html
<div class="hero-card">
  <h2>⚔️ Создание персонажа</h2>

  <!-- Шаг 1: Имя -->
  <div class="form-group">
    <label>Имя героя</label>
    <input type="text" [formField]="heroForm.name" placeholder="Введите имя..." />
    @if (heroForm.name().touched() && heroForm.name().invalid()) {
      <div class="error">{{ heroForm.name().errors()[0].message }}</div>
    }
  </div>

  <!-- Шаг 2: Раса и класс -->
  <div class="row">
    <div class="form-group">
      <label>Раса</label>
      <select [formField]="heroForm.race">
        @for (race of races; track race) {
          <option [value]="race">{{ raceLabels[race] }}</option>
        }
      </select>
    </div>
    <div class="form-group">
      <label>Класс</label>
      <select [formField]="heroForm.heroClass">
        @for (cls of classes; track cls) {
          <option [value]="cls">{{ classLabels[cls] }}</option>
        }
      </select>
    </div>
  </div>

  <!-- Шаг 3: Оставшиеся очки -->
  <div class="points-remaining" [class.ok]="remainingPoints() >= 0" [class.over]="remainingPoints() < 0">
    Очки: {{ remainingPoints() }} / {{ totalPoints }}
  </div>

  <!-- Шаг 4: Характеристики -->
  <div class="stats-grid">
    @for (stat of statKeys; track stat) {
      <div class="stat-row">
        <span class="stat-name">
          {{ statLabels[stat] }}
          @if (raceBonuses()[stat]; as bonus) {
            <span class="bonus-badge">+{{ bonus }}</span>
          }
        </span>
        <div class="stat-bar-wrapper">
          <div
            class="stat-bar {{ stat }}"
            [style.width.%]="totalStat(stat) * 100 / 30"
          ></div>
        </div>
        <div class="stat-controls">
          <button (click)="decrementStat(stat)" [disabled]="heroModel().stats[stat] <= 1">−</button>
          <span class="stat-value">{{ totalStat(stat) }}</span>
          <button (click)="incrementStat(stat)" [disabled]="remainingPoints() <= 0">+</button>
        </div>
      </div>
    }
  </div>

  <!-- Шаг 5: Submit -->
  <button class="submit-btn" [disabled]="heroForm().invalid() || remainingPoints() < 0" (click)="onSubmit()">
    Создать героя
  </button>

  <!-- Шаг 6: Индикатор автосохранения -->
  <div class="save-indicator" [class.visible]="showSaveIndicator()">
    💾 Автосохранено
  </div>
</div>
```

### 4. `src/app/hero-creator/hero-creator.component.ts` (стартовый каркас)

Это файл, который спикер заполняет live. Начальное состояние — минимальный каркас:

```typescript
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero-creator',
  standalone: true,
  imports: [],
  templateUrl: './hero-creator.component.html',
  styleUrl: './hero-creator.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCreatorComponent {
  // Live coding начинается здесь
}
```

### 5. `src/styles.css`

```css
body {
  margin: 0;
  padding: 2rem 1rem;
  background: #0f0f23;
  min-height: 100vh;
}
```

### 6. `src/app/app.component.ts`

```typescript
import { Component } from '@angular/core';
import { HeroCreatorComponent } from './hero-creator/hero-creator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroCreatorComponent],
  template: '<app-hero-creator />',
})
export class AppComponent {}
```

---

## Пошаговый план live coding

### Шаг 1: Модель персонажа (3 мин)

**Что говорим аудитории:** «Начнём с модели данных. В Signal Forms модель — это обычный signal.»

**Код — добавляем в `hero-creator.component.ts`:**

```typescript
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  HeroData, Race, HeroClass, INITIAL_HERO,
  RACE_LABELS, CLASS_LABELS, STAT_LABELS, TOTAL_POINTS,
} from '../models/hero.model';

@Component({
  selector: 'app-hero-creator',
  standalone: true,
  imports: [],
  templateUrl: './hero-creator.component.html',
  styleUrl: './hero-creator.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCreatorComponent {
  // Константы для шаблона
  readonly races: Race[] = ['human', 'elf', 'dwarf', 'orc'];
  readonly classes: HeroClass[] = ['warrior', 'mage', 'rogue', 'paladin'];
  readonly statKeys = ['strength', 'agility', 'intellect', 'endurance'] as const;
  readonly raceLabels = RACE_LABELS;
  readonly classLabels = CLASS_LABELS;
  readonly statLabels = STAT_LABELS;
  readonly totalPoints = TOTAL_POINTS;

  // Модель — обычный signal!
  heroModel = signal<HeroData>(structuredClone(INITIAL_HERO));
}
```

**Что показываем:** Сигнал создан, можно прочитать через `heroModel()`. Никаких FormGroup, FormControl.

---

### Шаг 2: Подключаем form() и FormField (5 мин)

**Что говорим:** «Теперь оборачиваем модель в форму — одна строка. И биндим через [formField].»

**Код — добавляем imports и форму:**

```typescript
import { form, FormField, required, minLength, validate } from '@angular/forms/signals';

// В imports компонента:
imports: [FormField],

// В классе, после heroModel:
heroForm = form(this.heroModel, (field) => {
  required(field.name, { message: 'Имя героя обязательно' });
  minLength(field.name, 2, { message: 'Минимум 2 символа' });
});
```

**Что показываем:** Раскомментируем в шаблоне поле имени и select расы/класса. Форма работает! Вводим имя — модель обновляется. Показываем валидацию — пустое имя, 1 символ.

---

### Шаг 3: computed() — оставшиеся очки и бонусы расы (7 мин)

**Что говорим:** «Добавим вычисляемые значения. computed() пересчитывается автоматически.»

**Код:**

```typescript
import { computed, signal, linkedSignal } from '@angular/core';
import { RACE_BONUSES, HeroStats } from '../models/hero.model';

// В классе:

// Бонусы расы — пересчитываются при смене расы
raceBonuses = computed(() => {
  const race = this.heroModel().race;
  return RACE_BONUSES[race];
});

// Оставшиеся очки
remainingPoints = computed(() => {
  const stats = this.heroModel().stats;
  const spent = stats.strength + stats.agility + stats.intellect + stats.endurance;
  return TOTAL_POINTS - spent;
});

// Итоговое значение характеристики (базовое + бонус расы)
totalStat(stat: keyof HeroStats): number {
  const base = this.heroModel().stats[stat];
  const bonus = this.raceBonuses()[stat] ?? 0;
  return base + bonus;
}

// Методы +/- для характеристик
incrementStat(stat: keyof HeroStats) {
  this.heroModel.update(hero => ({
    ...hero,
    stats: { ...hero.stats, [stat]: hero.stats[stat] + 1 },
  }));
}

decrementStat(stat: keyof HeroStats) {
  this.heroModel.update(hero => ({
    ...hero,
    stats: { ...hero.stats, [stat]: hero.stats[stat] - 1 },
  }));
}
```

**Что показываем:** Раскомментируем блок характеристик. Кликаем +/- — полоски и счётчик обновляются мгновенно. Меняем расу — бонусы пересчитываются. Обращаем внимание: **нет подписок, нет subscribe, нет takeUntil.**

---

### Шаг 4: Кастомная валидация (5 мин)

**Что говорим:** «Добавим проверку: нельзя потратить больше очков, чем есть. Используем validate().»

**Код — расширяем form():**

```typescript
heroForm = form(this.heroModel, (field) => {
  required(field.name, { message: 'Имя героя обязательно' });
  minLength(field.name, 2, { message: 'Минимум 2 символа' });

  // Кастомная валидация всей формы
  validate(field.stats, ({ value }) => {
    const stats = value();
    const spent = stats.strength + stats.agility + stats.intellect + stats.endurance;
    if (spent > TOTAL_POINTS) {
      return { kind: 'overSpent', message: `Потрачено ${spent} из ${TOTAL_POINTS} очков` };
    }
    return null;
  });
});
```

**Что показываем:** Если перерасход очков — кнопка submit блокируется, индикатор очков становится красным. Фокусируем внимание: валидация — просто функция, никаких AsyncValidator, никаких Observable.

---

### Шаг 5: effect() — автосохранение в localStorage (3 мин)

**Что говорим:** «Последний штрих — автосохранение. effect() реагирует на любое изменение сигнала.»

**Код:**

```typescript
import { effect, signal } from '@angular/core';

// В классе:

// Индикатор «Автосохранено»
showSaveIndicator = signal(false);

constructor() {
  // Автосохранение
  effect(() => {
    const hero = this.heroModel();
    localStorage.setItem('rpg-hero', JSON.stringify(hero));

    // Мигаем индикатором
    this.showSaveIndicator.set(true);
    setTimeout(() => this.showSaveIndicator.set(false), 1500);
  });

  // Восстановление при загрузке
  const saved = localStorage.getItem('rpg-hero');
  if (saved) {
    try {
      this.heroModel.set(JSON.parse(saved));
    } catch {}
  }
}
```

**Что показываем:** Раскомментируем индикатор автосохранения. Меняем имя/расу/характеристики — появляется «💾 Автосохранено». Обновляем страницу — данные восстанавливаются! **Никакого ngOnDestroy, никаких подписок.**

---

### Шаг 6: Submit и полировка (2 мин)

**Код:**

```typescript
onSubmit() {
  if (this.heroForm().valid() && this.remainingPoints() >= 0) {
    const hero = this.heroModel();
    console.log('Герой создан!', hero);
    alert(`${hero.name} (${RACE_LABELS[hero.race]} ${CLASS_LABELS[hero.heroClass]}) готов к приключениям!`);
  }
}
```

**Что показываем:** Заполняем всё, нажимаем «Создать героя» — работает. Показываем кнопку disabled при невалидной форме.

---

## Финальный код `hero-creator.component.ts`

```typescript
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal,
} from '@angular/core';
import {
  form,
  FormField,
  required,
  minLength,
  validate,
} from '@angular/forms/signals';
import {
  HeroData,
  HeroStats,
  Race,
  HeroClass,
  INITIAL_HERO,
  TOTAL_POINTS,
  RACE_BONUSES,
  RACE_LABELS,
  CLASS_LABELS,
  STAT_LABELS,
} from '../models/hero.model';

@Component({
  selector: 'app-hero-creator',
  standalone: true,
  imports: [FormField],
  templateUrl: './hero-creator.component.html',
  styleUrl: './hero-creator.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCreatorComponent {
  readonly races: Race[] = ['human', 'elf', 'dwarf', 'orc'];
  readonly classes: HeroClass[] = ['warrior', 'mage', 'rogue', 'paladin'];
  readonly statKeys = ['strength', 'agility', 'intellect', 'endurance'] as const;
  readonly raceLabels = RACE_LABELS;
  readonly classLabels = CLASS_LABELS;
  readonly statLabels = STAT_LABELS;
  readonly totalPoints = TOTAL_POINTS;

  heroModel = signal<HeroData>(structuredClone(INITIAL_HERO));

  heroForm = form(this.heroModel, (field) => {
    required(field.name, { message: 'Имя героя обязательно' });
    minLength(field.name, 2, { message: 'Минимум 2 символа' });
    validate(field.stats, ({ value }) => {
      const stats = value();
      const spent = stats.strength + stats.agility + stats.intellect + stats.endurance;
      if (spent > TOTAL_POINTS) {
        return { kind: 'overSpent', message: `Потрачено ${spent} из ${TOTAL_POINTS} очков` };
      }
      return null;
    });
  });

  raceBonuses = computed(() => RACE_BONUSES[this.heroModel().race]);

  remainingPoints = computed(() => {
    const { strength, agility, intellect, endurance } = this.heroModel().stats;
    return TOTAL_POINTS - (strength + agility + intellect + endurance);
  });

  showSaveIndicator = signal(false);

  constructor() {
    effect(() => {
      const hero = this.heroModel();
      localStorage.setItem('rpg-hero', JSON.stringify(hero));
      this.showSaveIndicator.set(true);
      setTimeout(() => this.showSaveIndicator.set(false), 1500);
    });

    const saved = localStorage.getItem('rpg-hero');
    if (saved) {
      try { this.heroModel.set(JSON.parse(saved)); } catch {}
    }
  }

  totalStat(stat: keyof HeroStats): number {
    return this.heroModel().stats[stat] + (this.raceBonuses()[stat] ?? 0);
  }

  incrementStat(stat: keyof HeroStats) {
    this.heroModel.update(h => ({
      ...h,
      stats: { ...h.stats, [stat]: h.stats[stat] + 1 },
    }));
  }

  decrementStat(stat: keyof HeroStats) {
    this.heroModel.update(h => ({
      ...h,
      stats: { ...h.stats, [stat]: h.stats[stat] - 1 },
    }));
  }

  onSubmit() {
    if (this.heroForm().valid() && this.remainingPoints() >= 0) {
      const hero = this.heroModel();
      alert(`${hero.name} (${RACE_LABELS[hero.race]} ${CLASS_LABELS[hero.heroClass]}) готов к приключениям!`);
    }
  }
}
```

---

## Заметки для спикера

1. **Перед уроком:** создай StackBlitz-проект, проверь что всё компилируется. Сделай закладку.
2. **Стратегия раскомментирования:** HTML-шаблон готов целиком. На каждом шаге раскомментируешь нужный блок (имя, раса/класс, характеристики, submit, индикатор).
3. **Если что-то пойдёт не так:** в документе есть финальный код — можно быстро вставить и продолжить.
4. **Акценты для аудитории:**
   - «Заметьте — нет ngOnDestroy»
   - «Нет subscribe, нет takeUntil»
   - «Модель — просто signal, форма — просто form()»
   - «computed пересчитывается сам, мы нигде не вызываем recalculate»
5. **Signal Forms = experimental.** Обязательно упомянуть в конце: это экспериментальный API Angular 21, в production использовать с осторожностью.
