# Live coding: Signal Forms в Angular 20

**Длительность:** 30–40 минут
**Ветка:** `lesson/forge-live-coding`
**Стартовое состояние:** готовая вёрстка + `ForgeComponent` с чистым `heroModel = signal<Hero>(...)`, без `form()`, без `[formField]`, без валидаций. Кастомные контролы `RacePicker` и `StatSlider` уже реализованы как `FormValueControl`, их мы только подключаем.

**Что в итоге будет показано:**
1. `signal()` + `form(model, schema)`
2. `[formField]` на нативных `<input>`/`<select>`/`<textarea>`
3. Синхронные валидаторы: `required`, `minLength`, `maxLength`
4. Состояния формы: `valid() / invalid() / pending() / touched() / errors()`
5. `validate()` — кросс-полевая валидация (сумма очков ≤ 20)
6. `validateAsync` + `resource()` — проверка имени на сервере
7. `FormValueControl` — внутренность `RacePicker` (бегло показываем)
8. Вложенные группы (`path.backstory.origin`, `path.backstory.biography`)
9. `submit()` с `action`
10. Бонус: `effect()` для логирования модели

---

## Тайминг

| Мин   | Шаг                                                |
| ----- | -------------------------------------------------- |
| 0–2   | Вступление: что будем делать, показать готовый UI   |
| 2–7   | **Шаг 1.** `form()` + `[formField]` на имени        |
| 7–12  | **Шаг 2.** Синхронные валидаторы + вывод ошибок     |
| 12–16 | **Шаг 3.** `<select>` класса и `RacePicker`         |
| 16–22 | **Шаг 4.** `StatSlider` + кросс-полевая валидация   |
| 22–25 | **Шаг 5.** Вложенная группа `backstory`             |
| 25–31 | **Шаг 6.** Асинхронная валидация имени              |
| 31–34 | **Шаг 7.** `submit()` + статус формы                |
| 34–37 | **Шаг 8.** `effect()` + `CharacterSheet` живое превью |
| 37–40 | Итог, Q&A                                          |

---

## Шаг 0. Вступление (2 мин)

Показать заранее работающий финальный вариант (в другой вкладке или скриншот), чтобы зрители понимали цель. Озвучить три фразы, которые прозвучат весь урок:

- **Модель** — обычный `signal<Hero>()`. Это источник правды.
- **Форма** — это **не** хранилище данных. Это **валидационная схема** поверх модели.
- **`[formField]`** — директива, которая подключает нативный контрол к полю формы.

Показать стартовое состояние в браузере: вёрстка есть, инпуты работают визуально, но ничего не привязано.

---

## Шаг 1. `form()` + `[formField]` на имени (5 мин)

**Цель:** показать минимально работающую форму в двух строках.

### 1.1. Открыть `src/app/pages/forge/forge.component.ts`

Добавить импорт и одну строку с `form()`:

```ts
import { form, FormField } from '@angular/forms/signals';
```

В `@Component.imports` добавить `FormField`:

```ts
imports: [FormField, RacePicker, StatSlider, CharacterSheet],
```

В теле класса, сразу под `heroModel`:

```ts
readonly heroForm = form(this.heroModel);
```

**Что сказать:** «`form()` принимает сигнал-модель и возвращает proxy-объект. Через него мы будем ходить к полям: `heroForm.name`, `heroForm.stats.strength`. Proxy отражает структуру `Hero` один в один — TypeScript знает типы всех полей.»

### 1.2. Открыть `forge.component.html`

Найти `<input>` имени и навесить `[formField]`:

```html
<input type="text" placeholder="Шепните имя…" [formField]="heroForm.name" />
```

**Что сказать:** «`heroForm.name` — это не значение, а **ссылка на поле**. Директива `[formField]` связывает её с нативным инпутом: читает значение, пишет значение, отслеживает touched/dirty. Нам не нужны ни `ngModel`, ни `FormControl`, ни `@Input`/`@Output`.»

### 1.3. Проверить в браузере

Открыть DevTools → Elements. Ввести имя, убедиться что оно появляется в `CharacterSheet` справа (он читает `heroModel()`). Сказать: «Модель обновляется, превью реагирует через `computed()`. Вся связка уже работает.»

---

## Шаг 2. Синхронные валидаторы + вывод ошибок (5 мин)

**Цель:** показать, что форма — это схема, а ошибки — часть состояния поля.

### 2.1. Расширить `form()` в `forge.component.ts`

```ts
import { form, FormField, required, minLength } from '@angular/forms/signals';
```

```ts
readonly heroForm = form(this.heroModel, (path) => {
  required(path.name, { message: 'Нужно имя' });
  minLength(path.name, 2, { message: 'Минимум 2 символа' });
});
```

**Что сказать:** «Второй аргумент `form()` — функция-схема. В неё приходит `path` — типизированный маршрут к полям модели. `required(path.name, ...)` говорит: поле `name` обязательно. `path` не хранит значения, он только адресует поле — как lens из функционального программирования.»

### 2.2. Добавить вывод ошибок в шаблоне

Найти блок `field-meta` под инпутом имени и заменить его содержимое:

```html
<div class="field-meta">
  @if (heroForm.name().touched() && heroForm.name().invalid()) {
    <span class="err">{{ heroForm.name().errors()[0].message }}</span>
  } @else {
    <span>мин 2 символа</span>
  }
</div>
```

**Что сказать:** «Обратите внимание на `heroForm.name()` со скобками. `heroForm.name` — ссылка на поле, а `heroForm.name()` — вызов сигнала, который возвращает **состояние**: `valid()`, `invalid()`, `touched()`, `errors()`, `value()`, `pending()`. Всё это реактивные сигналы — шаблон пересчитается автоматически.»

### 2.3. Показать в браузере

1. Кликнуть в поле, выйти не заполнив → появится «Нужно имя».
2. Ввести одну букву → «Минимум 2 символа».
3. Ввести две → сообщение пропадает.

«Вот это `touched()` — стандартное поведение: ошибку показываем только после того, как пользователь тронул поле. `valid()` / `invalid()` работают мгновенно, а `touched()` — педагогично.»

---

## Шаг 3. `<select>` класса и `RacePicker` (4 мин)

**Цель:** показать, что `[formField]` работает и с селектом, и с кастомным контролом одинаково.

### 3.1. Призвание (`<select>`)

В шаблоне:

```html
<select [formField]="heroForm.heroClass">
  @for (cls of classes; track cls) {
    <option [value]="cls">{{ classLabels[cls] }}</option>
  }
</select>
```

«Обычный нативный `<select>`. `[formField]` умеет его читать и писать из коробки — как любой форм-элемент.»

### 3.2. Раса (`RacePicker`)

В шаблоне:

```html
<app-race-picker [formField]="heroForm.race" />
```

**Открыть** `src/app/pages/forge/controls/race-picker.component.ts` и показать 30 секунд:

```ts
export class RacePicker implements FormValueControl<Race> {
  readonly value = model<Race>('human');
  // ...
}
```

**Что сказать:** «Вот вся магия. `RacePicker` реализует `FormValueControl<Race>`. Всё, что нужно — это `model<Race>()` с именем `value`. Этот `model` — двусторонний signal: родитель читает и пишет. Когда мы пишем `<app-race-picker [formField]="heroForm.race">`, `[formField]` подключается к `value` автоматически, потому что контракт интерфейса один. Никакого `ControlValueAccessor`, никакого `NG_VALUE_ACCESSOR` провайдера.»

Открыть шаблон `race-picker.component.html`, показать что внутри — обычный `@for` с кнопками и `(click)="value.set(race)"`:

```html
<button type="button" class="race-card" (click)="value.set(race)">
```

«Пишем `value.set(...)` — модель обновляется, форма реагирует, внешний мир не знает, что внутри кнопки.»

### 3.3. Показать в браузере

Выбрать расу → в `CharacterSheet` обновляется `raceLabel()`. Переключить класс — обновляется `classLabel()`. Всё реактивно.

---

## Шаг 4. `StatSlider` + кросс-полевая валидация (6 мин)

**Цель:** показать, что `[formField]` работает с вложенным полем, и ввести `validate()` на уровне группы.

### 4.1. Подключить слайдеры

В шаблоне найти `@for (key of statKeys; track key)` и добавить `[formField]`:

```html
@for (key of statKeys; track key) {
  <app-stat-slider
    [formField]="heroForm.stats[key]"
    [label]="statLabels[key]"
  />
}
```

**Что сказать:** «`heroForm.stats[key]` — доступ к вложенному полю через индекс. TypeScript знает, что `stats` — это объект с полями-числами, поэтому `heroForm.stats[key]` типизирован как поле `number`. Не нужно `FormArray`/`FormGroup` — мы работаем напрямую с формой модели.»

Можно открыть `StatSlider` на секунду и сказать «точно такой же `FormValueControl<number>`, как и `RacePicker`».

### 4.2. Показать что можно «перетратить» очки

В браузере накрутить все 4 характеристики до максимума → `CharacterSheet` обновляется, но никакой ошибки нет. Сказать: «Модель позволяет потратить сколько угодно. Нужно правило: сумма не больше 20.»

### 4.3. Добавить кросс-полевую валидацию

В `forge.component.ts`:

```ts
import { form, FormField, required, minLength, validate } from '@angular/forms/signals';
import { CLASSES, ..., remainingPoints, /* ... */ } from './hero.model';
```

В схеме формы (после `minLength` имени):

```ts
validate(path.stats, ({ value }) => {
  const stats = value();
  const remaining = remainingPoints(stats);
  if (remaining < 0) {
    return { kind: 'overSpent', message: `Потрачено на ${-remaining} больше` };
  }
  return null;
});
```

**Что сказать:** «`validate()` — кастомный валидатор на любом поле или группе полей. Здесь мы валидируем **всю группу** `path.stats` целиком. Колбэк получает `value` — сигнал, который возвращает текущее значение группы. Мы пересчитываем сумму и возвращаем ошибку или `null`. Это и есть кросс-полевая валидация: условие зависит от нескольких полей сразу, а правило лежит в одном месте.»

Добавить `readonly remaining` в класс (если нужен в шаблоне):

```ts
readonly remaining = computed(() => remainingPoints(this.heroModel().stats));
```

Не забыть импорт `computed`:

```ts
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
```

### 4.4. Показать ошибку группы и счётчик в шаблоне

Найти `<div class="points-counter">` и заменить:

```html
<div class="points-counter" [class.over]="remaining() < 0">
  <span class="label">Осталось очков</span>
  <span class="value">{{ remaining() }} / {{ totalPoints }}</span>
</div>
@if (heroForm.stats().invalid()) {
  <div class="field-meta">
    <span class="err">{{ heroForm.stats().errors()[0].message }}</span>
  </div>
}
```

**Что сказать:** «Смотрите: `heroForm.stats()` — это тоже сигнал состояния, но уже для группы. `.invalid()` станет `true`, как только сумма превысит 20, и мы покажем сообщение из `.errors()[0].message`. Никакие слайдеры не знают друг о друге — правило живёт в схеме.»

### 4.5. Показать в браузере

Накрутить ×4 стат до 6 → загорается «Потрачено на 4 больше», счётчик краснеет. Убавить → исчезает.

---

## Шаг 5. Вложенная группа `backstory` (3 мин)

**Цель:** 30 секунд про `path.foo.bar`, и у нас есть вложенные поля.

### 5.1. Привязать `origin` и `biography`

В шаблоне — в секции v. предыстория — два поля:

```html
<select [formField]="heroForm.backstory.origin">
  @for (origin of origins; track origin) {
    <option [value]="origin">{{ originLabels[origin] }}</option>
  }
</select>
```

```html
<textarea
  [formField]="heroForm.backstory.biography"
  placeholder="Опишите главу его юности или оставьте летописцу…"
></textarea>
```

### 5.2. Добавить валидаторы в схему

```ts
import { form, FormField, required, minLength, maxLength, validate } from '@angular/forms/signals';
```

```ts
required(path.backstory.origin, { message: 'Выберите происхождение' });
maxLength(path.backstory.biography, 280, { message: 'Не более 280 символов' });
```

**Что сказать:** «Никаких `FormGroup` объявлять не надо. Структура схемы — это структура модели. Мы пишем `path.backstory.origin`, и оно типизировано, и работает. Вложенные группы получаются бесплатно.»

### 5.3. Добавить счётчик символов

В шаблоне найти `field-meta` под textarea:

```html
<div class="field-meta">
  <span>{{ heroForm.backstory.biography().value().length }} / 280</span>
  @if (heroForm.backstory.biography().invalid()) {
    <span class="err">{{ heroForm.backstory.biography().errors()[0].message }}</span>
  }
</div>
```

«`heroForm.backstory.biography().value()` — это `.value()` на сигнале состояния поля. Он возвращает текущее значение — строку. Всё цепочкой, всё реактивно.»

---

## Шаг 6. Асинхронная валидация имени (6 мин)

**Цель:** вау-момент про `resource()` и `validateAsync`.

### 6.1. Показать сервис

Открыть `src/app/pages/forge/hero-name.service.ts` и показать две секунды:

```ts
async checkAvailability(name: string): Promise<NameAvailability> {
  await wait(600);
  return { available: !LEGENDARY_NAMES.has(name.toLowerCase()) };
}
```

«Обычный сервис, возвращает Promise с задержкой. Представьте, что это HTTP-запрос к бэку. Там есть список занятых имён: `aragorn`, `gandalf`, и так далее.»

### 6.2. Добавить `validateAsync`

В `forge.component.ts`:

```ts
import {
  form, FormField, required, minLength, maxLength, validate, validateAsync,
} from '@angular/forms/signals';
import { resource, inject, type Signal } from '@angular/core';
import { HeroNameService, type NameAvailability } from './hero-name.service';
```

В классе:

```ts
private readonly nameService = inject(HeroNameService);
```

В схему формы (после `minLength` имени):

```ts
validateAsync(path.name, {
  params: ({ value }) => value().trim(),
  factory: (nameSignal: Signal<string | undefined>) =>
    resource({
      params: () => nameSignal(),
      loader: async ({ params: name }): Promise<NameAvailability | undefined> => {
        if (!name) return undefined;
        return this.nameService.checkAvailability(name);
      },
    }),
  onSuccess: (result) =>
    result?.available
      ? null
      : { kind: 'nameTaken', message: 'Это имя уже в хрониках' },
  onError: () => ({ kind: 'serverError', message: 'Не удалось проверить имя' }),
});
```

**Что сказать (это самое важное объяснение урока):**
- «`validateAsync` — асинхронная версия `validate`. Но она устроена поверх `resource()`.»
- «`resource()` — это примитив Angular для асинхронной загрузки данных. Он умеет отменять устаревшие запросы, дедуплицировать, отслеживать статусы. Здесь мы используем его как реактивный source.»
- «`params` — что считается "ключом" запроса. Если имя не менялось — повторного запроса не будет. Если меняется — старый запрос отменяется.»
- «`factory` — фабрика ресурса, в неё приходит signal с текущим значением `params`. Мы возвращаем `resource` с нашим loader'ом.»
- «`onSuccess` / `onError` — как превратить результат в ошибку формы или `null`.»
- «Всё это интегрировано в состояние поля: `heroForm.name().pending()` станет `true` пока идёт запрос. Никакого своего дебаунсера, никакого `takeUntil`.»

### 6.3. Улучшить вывод в шаблоне

Найти блок `field-meta` под инпутом имени и расширить:

```html
<div class="field-meta">
  @if (heroForm.name().pending()) {
    <span class="pending">сверяемся с хрониками…</span>
  } @else if (heroForm.name().touched() && heroForm.name().invalid()) {
    <span class="err">{{ heroForm.name().errors()[0].message }}</span>
  } @else if (heroForm.name().valid() && heroForm.name().value().length > 0) {
    <span class="ok">✓ в хрониках свободно</span>
  } @else {
    <span>мин 2 · асинхронная проверка</span>
  }
</div>
```

### 6.4. Показать в браузере

1. Ввести `Aragorn` → «сверяемся с хрониками…» → 600 мс → «Это имя уже в хрониках».
2. Ввести `Borin` → «сверяемся…» → «✓ в хрониках свободно».
3. Быстро напечатать несколько букв → увидеть, что старые запросы не долетают (только последний).

«Обратите внимание на плавность — нет мигания, нет race condition, нет ручной отмены. `resource()` делает всё.»

---

## Шаг 7. `submit()` + статус формы (3 мин)

**Цель:** закрыть цикл и привязать `status-badge`.

### 7.1. Обработчик submit

```ts
import {
  form, FormField, required, minLength, maxLength, validate, validateAsync, submit,
} from '@angular/forms/signals';
```

```ts
protected onSubmit(event: Event): void {
  event.preventDefault();
  submit(this.heroForm, {
    action: async () => {
      const h = this.heroModel();
      alert(`${h.name} — ${CLASS_LABELS[h.heroClass]} — входит в легенду.`);
    },
  });
}
```

### 7.2. Форма и кнопка

В шаблоне:

```html
<form class="forge-grid" novalidate (submit)="onSubmit($event)">
```

```html
<button class="btn btn-ember" type="submit"
        [disabled]="heroForm().invalid() || heroForm().pending()">
  <span>Выковать чемпиона</span>
</button>
```

### 7.3. Привязать `status-badge`

Найти `<div class="status-badge">` и заменить статику:

```html
<div class="status-badge">
  <div class="row" [class.invalid]="heroForm().invalid()">
    <span>форма</span>
    <strong>{{ heroForm().valid() ? 'готова' : (heroForm().pending() ? 'ждёт…' : 'ошибка') }}</strong>
  </div>
  <div class="row" [class.pending]="heroForm.name().pending()">
    <span>имя</span>
    <strong>{{ heroForm.name().pending() ? 'проверяем…' : (heroForm.name().valid() ? 'свободно' : 'ошибка') }}</strong>
  </div>
  <div class="row" [class.invalid]="remaining() < 0">
    <span>очки</span>
    <strong>{{ totalPoints - remaining() }} / {{ totalPoints }}</strong>
  </div>
</div>
```

**Что сказать:** «`heroForm()` без пути — это состояние всей формы целиком. `valid()` станет `true` только когда все поля валидны, async-проверки завершены, и нет ошибок в кросс-полевых валидаторах.»

### 7.4. Показать в браузере

Заполнить всё правильно → `status-badge` становится «форма: готова», кнопка перестаёт быть disabled, submit → alert.

---

## Шаг 8. Бонус: `effect()` + `CharacterSheet` (3 мин)

**Цель:** показать, что модель — это чистый сигнал, и поверх можно навесить любую реактивную логику.

### 8.1. Показать `CharacterSheet`

Открыть `character-sheet.component.ts` и показать `computed`:

```ts
protected readonly displayName = computed(() => this.hero().name?.trim() || 'Безымянный');
protected readonly backstoryPreview = computed(() => { /* ... */ });
```

«Весь `CharacterSheet` построен на `computed()` от `input.required<Hero>()`. Мы ни разу не подписываемся на форму — мы читаем модель. Форма не знает, что есть превью. Превью не знает, что есть форма. Они развязаны через signal-модель.»

### 8.2. Бонусный `effect`

В `forge.component.ts` добавить:

```ts
import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
```

```ts
constructor() {
  effect(() => {
    console.log('hero', this.heroModel());
  });
}
```

Открыть DevTools → Console. Менять имя, статы → видеть логи.

«`effect` — третий кит signals. Нужен для побочных эффектов: логи, localStorage, аналитика, DOM-манипуляции. Здесь одна строчка делает то, для чего в старых формах нужен был `.valueChanges.subscribe()`.»

---

## Финальная структура `forge.component.ts` (справочник)

```ts
import {
  ChangeDetectionStrategy, Component, computed, effect, inject, resource, signal, type Signal,
} from '@angular/core';
import {
  form, FormField, required, minLength, maxLength, validate, validateAsync, submit,
} from '@angular/forms/signals';
import { CharacterSheet } from './character-sheet.component';
import { RacePicker } from './controls/race-picker.component';
import { StatSlider } from './controls/stat-slider.component';
import { HeroNameService, type NameAvailability } from './hero-name.service';
import {
  CLASSES, CLASS_LABELS, ORIGINS, ORIGIN_LABELS, STAT_KEYS, STAT_LABELS,
  TOTAL_POINTS, INITIAL_HERO, remainingPoints, type Hero,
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

  protected readonly classes = CLASSES;
  protected readonly classLabels = CLASS_LABELS;
  protected readonly origins = ORIGINS;
  protected readonly originLabels = ORIGIN_LABELS;
  protected readonly statKeys = STAT_KEYS;
  protected readonly statLabels = STAT_LABELS;
  protected readonly totalPoints = TOTAL_POINTS;

  readonly heroModel = signal<Hero>(structuredClone(INITIAL_HERO));

  readonly heroForm = form(this.heroModel, (path) => {
    required(path.name, { message: 'Нужно имя' });
    minLength(path.name, 2, { message: 'Минимум 2 символа' });

    validateAsync(path.name, {
      params: ({ value }) => value().trim(),
      factory: (nameSignal: Signal<string | undefined>) =>
        resource({
          params: () => nameSignal(),
          loader: async ({ params: name }): Promise<NameAvailability | undefined> => {
            if (!name) return undefined;
            return this.nameService.checkAvailability(name);
          },
        }),
      onSuccess: (result) =>
        result?.available
          ? null
          : { kind: 'nameTaken', message: 'Это имя уже в хрониках' },
      onError: () => ({ kind: 'serverError', message: 'Не удалось проверить имя' }),
    });

    validate(path.stats, ({ value }) => {
      const stats = value();
      const remaining = remainingPoints(stats);
      if (remaining < 0) {
        return { kind: 'overSpent', message: `Потрачено на ${-remaining} больше` };
      }
      return null;
    });

    required(path.backstory.origin, { message: 'Выберите происхождение' });
    maxLength(path.backstory.biography, 280, { message: 'Не более 280 символов' });
  });

  readonly remaining = computed(() => remainingPoints(this.heroModel().stats));

  constructor() {
    effect(() => console.log('hero', this.heroModel()));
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
```

---

## Что сказать в заключение (1 мин)

- **Модель и форма разделены.** Модель — `signal<Hero>`. Форма — это схема валидации, наложенная поверх. Можно иметь одну модель и несколько форм, или форму без модели (редко), или несколько компонентов, читающих одну и ту же модель разными способами.
- **Ничего не подписываемся.** Ни `valueChanges.subscribe`, ни `takeUntil`. Всё через signals.
- **Async — первоклассный гражданин.** `validateAsync` + `resource()` снимает всю боль debounce/cancel.
- **Кастомные контролы — один интерфейс.** `FormValueControl<T>` + `model<T>('value')`. Пять строк кода.
- **Типы сквозные.** От `Hero` до `heroForm.stats.strength().value()` — TypeScript знает тип на каждом шаге.

Показать финальную форму ещё раз, закрыть.

---

## Подсказки на случай, если всё пойдёт не так

- **`[formField]` даёт ошибку «не существует».** Не добавили `FormField` в `imports` компонента.
- **`path.name` красное.** Забыли указать тип в `signal<Hero>(...)` — TypeScript не знает структуру.
- **`validateAsync` вечно в `pending`.** Скорее всего `loader` возвращает `undefined` без явного `return`, и `onSuccess` не срабатывает.
- **Custom control не обновляется.** Проверить, что в компоненте `readonly value = model<T>('value')` — именно имя `value`, не `data`/`model`.
- **Submit не срабатывает.** Проверить `(submit)="onSubmit($event)"` на `<form>`, и что кнопка `type="submit"`.
- **Рабочая финальная версия:** `git checkout main` (после возврата обратно: `git checkout lesson/forge-live-coding`).

---

## Полезные команды во время урока

```bash
npm start           # dev-server на 0.0.0.0:4200
npx tsc --noEmit -p tsconfig.app.json   # быстрый typecheck без сборки
```

## Ссылки на репо-артефакты

- Starting state: `lesson/forge-live-coding` HEAD (этот коммит)
- Полная рабочая версия: `main`
- `HeroNameService`: `src/app/pages/forge/hero-name.service.ts`
- `RacePicker`: `src/app/pages/forge/controls/race-picker.component.ts`
- `StatSlider`: `src/app/pages/forge/controls/stat-slider.component.ts`
- `CharacterSheet`: `src/app/pages/forge/character-sheet.component.ts`
