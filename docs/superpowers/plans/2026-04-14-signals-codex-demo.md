# The Signals Codex — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 3-route Angular 21 demo app for an open lecture on Signal Forms and Signals: a landing page, an RPG hero creator (`Hero Forge`) demonstrating the full Signal Forms API, and a signal/effect demo (`The Resonance`) with three reactive orbs and ripple effects.

**Architecture:** Standalone Angular 21 components, lazy-loaded routes, `OnPush` change detection everywhere. Two feature modules under `src/app/features/{forge,resonance}/`. A small shared `ui/` folder for design tokens and the rotating sigil. Form state via `signal()` + `form()` from `@angular/forms/signals`. No NgModules. Tailwind v4 utility classes for layout/spacing, component CSS for animations and aesthetic details, with a shared `tokens.css` injected via `src/styles.css`.

**Tech Stack:** Angular 21.2, `@angular/forms/signals` (stable), `@angular/router`, Tailwind v4 (already wired), TypeScript 5.9, Vitest 4 + jsdom for tests.

---

## Reference: design prototypes

The visual design has been approved. Reference these three files when implementing — copy markup structure, classnames, and CSS rules verbatim (adjusting only Angular-specific bits like attribute bindings):

- `design/tokens.css` — shared CSS variables, fonts, base styles
- `design/home.html` — landing page reference
- `design/forms.html` — Hero Forge reference
- `design/signals.html` — The Resonance reference

**Typography rule (memory-backed):** never use Fraunces italic + dim parchment colors for body text, descriptions, textareas, or any sentence longer than ~5 words. IBM Plex Sans (`var(--font-body)`) at full `--parchment` color and `font-weight: 300` is the body default. Italic Fraunces is ONLY for short H1/H2 accent words and short decorative `.sub` labels.

---

## File Structure

### Files to create

```
src/
├── styles.css                                        # MODIFY: import design tokens, set base body
├── app/
│   ├── app.routes.ts                                 # MODIFY: 3 lazy routes
│   ├── app.html                                      # MODIFY: <router-outlet/> + crumb-nav slot
│   ├── app.ts                                        # MODIFY: simple shell (no title)
│   ├── ui/
│   │   ├── tokens.css                                # CREATE: copied from design/tokens.css
│   │   ├── sigil.component.ts                        # CREATE: rotating SVG corner sigil
│   │   ├── crumb-nav.component.ts                    # CREATE: top-left breadcrumb
│   │   └── deco-rule.component.ts                    # CREATE: <hr> with center diamond
│   ├── pages/
│   │   ├── home/
│   │   │   ├── home.component.ts                     # CREATE: landing page
│   │   │   └── home.component.css                    # CREATE: page-specific styles
│   │   ├── forge/
│   │   │   ├── forge.component.ts                    # CREATE: Hero Forge route
│   │   │   ├── forge.component.html                  # CREATE: form template
│   │   │   ├── forge.component.css                   # CREATE: form styles
│   │   │   ├── hero.model.ts                         # CREATE: types, constants, lore tables
│   │   │   ├── hero-name.service.ts                  # CREATE: fake async name uniqueness check
│   │   │   ├── hero-name.service.spec.ts             # CREATE: unit test for service
│   │   │   ├── hero-storage.service.ts               # CREATE: localStorage save/restore
│   │   │   ├── hero-storage.service.spec.ts          # CREATE: unit test for storage
│   │   │   ├── controls/
│   │   │   │   ├── race-picker.component.ts          # CREATE: custom FormValueControl<Race>
│   │   │   │   ├── race-picker.component.css         # CREATE: race card grid styles
│   │   │   │   ├── stat-slider.component.ts          # CREATE: custom FormValueControl<number>
│   │   │   │   └── stat-slider.component.css         # CREATE: bar + buttons styles
│   │   │   └── character-sheet.component.ts          # CREATE: live preview panel
│   │   └── resonance/
│   │       ├── resonance.component.ts                # CREATE: The Resonance route
│   │       ├── resonance.component.html              # CREATE: stage + readout + cast
│   │       ├── resonance.component.css               # CREATE: orbs, ripples, layout
│   │       └── resonance.signals.ts                  # CREATE: pure signal logic (testable)
│   │       └── resonance.signals.spec.ts             # CREATE: unit test for signal chain
```

### Files to modify

- `src/styles.css` — add `@import './app/ui/tokens.css';` after the Tailwind import; add base body rules.
- `src/app/app.routes.ts` — add 3 lazy routes.
- `src/app/app.html` — replace default Angular CLI scaffolding with `<router-outlet/>` plus a fixed `<app-sigil/>` and `<app-crumb-nav/>`.
- `src/app/app.ts` — strip the default `title` signal, import `Sigil` and `CrumbNav`.

### Files to delete (after verification)

- `src/app/app.css` (if empty after refactor)
- `src/app/app.spec.ts` (default Angular CLI test, replace with our own minimal one only if needed)
- `2026-04-07-rpg-hero-creator-live-coding.md` — keep, it's the original brief.

---

## Conventions

1. **All components are standalone** (Angular v20+ default — do NOT add `standalone: true`).
2. **All components use `changeDetection: ChangeDetectionStrategy.OnPush`.**
3. **All inputs/outputs via `input()` / `output()` functions**, never decorators.
4. **All injections via `inject()`**, never constructor injection.
5. **Native control flow** (`@if`, `@for`, `@switch`).
6. **Class bindings only** (`[class.foo]="..."`), no `ngClass`.
7. **Style bindings only** (`[style.foo]="..."`), no `ngStyle`.
8. **No `any`** — use `unknown` if uncertain.
9. **Templates and styles in external files** for any component over ~30 lines of template; small components may use inline.
10. **Tests use Vitest** (`describe`, `it`, `expect`) — Vitest 4 is configured.
11. **Commit after every passing task.** Use Conventional Commits style: `feat:`, `test:`, `refactor:`, `docs:`, `chore:`.
12. **No comments in code** unless explaining a non-obvious why.

---

## Task 0: Wire up shared styles and shell

**Files:**
- Modify: `src/styles.css`
- Create: `src/app/ui/tokens.css`
- Modify: `src/app/app.routes.ts`
- Modify: `src/app/app.html`
- Modify: `src/app/app.ts`

- [ ] **Step 0.1: Copy design tokens into the app**

Copy `design/tokens.css` to `src/app/ui/tokens.css` verbatim. Then in `src/styles.css` add the import after Tailwind:

```css
/* You can add global styles to this file, and also import other style files */

@import 'tailwindcss';
@import './app/ui/tokens.css';
```

- [ ] **Step 0.2: Replace `src/app/app.html` with the shell**

```html
<app-sigil />
<app-crumb-nav />
<router-outlet />
```

- [ ] **Step 0.3: Update `src/app/app.ts`**

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sigil } from './ui/sigil.component';
import { CrumbNav } from './ui/crumb-nav.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sigil, CrumbNav],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
```

- [ ] **Step 0.4: Define the 3 lazy routes**

Replace `src/app/app.routes.ts` with:

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'The Signals Codex',
  },
  {
    path: 'forge',
    loadComponent: () => import('./pages/forge/forge.component').then(m => m.ForgeComponent),
    title: 'Hero Forge · The Signals Codex',
  },
  {
    path: 'resonance',
    loadComponent: () => import('./pages/resonance/resonance.component').then(m => m.ResonanceComponent),
    title: 'The Resonance · The Signals Codex',
  },
  { path: '**', redirectTo: '' },
];
```

- [ ] **Step 0.5: Verify build does not break (components don't exist yet, so create stubs first)**

Create three stub files so the build succeeds:

`src/app/pages/home/home.component.ts`:
```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
@Component({ selector: 'app-home', template: '<p>home stub</p>', changeDetection: ChangeDetectionStrategy.OnPush })
export class HomeComponent {}
```

`src/app/pages/forge/forge.component.ts`:
```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
@Component({ selector: 'app-forge', template: '<p>forge stub</p>', changeDetection: ChangeDetectionStrategy.OnPush })
export class ForgeComponent {}
```

`src/app/pages/resonance/resonance.component.ts`:
```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
@Component({ selector: 'app-resonance', template: '<p>resonance stub</p>', changeDetection: ChangeDetectionStrategy.OnPush })
export class ResonanceComponent {}
```

- [ ] **Step 0.6: Commit**

```bash
git add src/styles.css src/app/ui/tokens.css src/app/app.html src/app/app.ts src/app/app.routes.ts src/app/pages
git commit -m "chore: wire up routes, shared tokens, app shell"
```

---

## Task 1: Sigil component (rotating SVG)

**Files:**
- Create: `src/app/ui/sigil.component.ts`

- [ ] **Step 1.1: Implement Sigil component**

```ts
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-sigil',
  template: `
    <svg class="sigil" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="#d4a84b" stroke-width="0.5" opacity="0.6"/>
      <circle cx="50" cy="50" r="36" fill="none" stroke="#d4a84b" stroke-width="0.5" opacity="0.4"/>
      <g stroke="#d4a84b" stroke-width="0.6" opacity="0.7">
        <line x1="50" y1="4"  x2="50" y2="14"/>
        <line x1="50" y1="86" x2="50" y2="96"/>
        <line x1="4"  y1="50" x2="14" y2="50"/>
        <line x1="86" y1="50" x2="96" y2="50"/>
        <line x1="18" y1="18" x2="25" y2="25"/>
        <line x1="75" y1="75" x2="82" y2="82"/>
        <line x1="82" y1="18" x2="75" y2="25"/>
        <line x1="25" y1="75" x2="18" y2="82"/>
      </g>
      <text x="50" y="55" text-anchor="middle" font-family="Cormorant Garamond" font-size="14" [attr.fill]="color()" font-style="italic">{{ glyph() }}</text>
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sigil {
  readonly glyph = input<string>('∿');
  readonly color = input<string>('#d4a84b');
}
```

(Sigil styles already live in `tokens.css` under `.sigil`.)

- [ ] **Step 1.2: Commit**

```bash
git add src/app/ui/sigil.component.ts
git commit -m "feat(ui): add rotating Sigil component"
```

---

## Task 2: CrumbNav component

**Files:**
- Create: `src/app/ui/crumb-nav.component.ts`

- [ ] **Step 2.1: Implement CrumbNav with router-aware label**

```ts
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';

const LABELS: Record<string, string> = {
  '':          'Home',
  'forge':     'Hero Forge',
  'resonance': 'The Resonance',
};

@Component({
  selector: 'app-crumb-nav',
  imports: [RouterLink],
  template: `
    <nav class="crumb-nav" aria-label="Breadcrumb">
      @if (segment() !== '') {
        <a routerLink="/">The Codex</a>
        <span class="sep">/</span>
        <span [style.color]="'var(--ember-soft)'">{{ label() }}</span>
      } @else {
        <span>The Codex</span>
        <span class="sep">/</span>
        <span [style.color]="'var(--ember-soft)'">Home</span>
      }
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CrumbNav {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly segment = computed(() => {
    const u = this.url();
    return u.replace(/^\//, '').split('/')[0] ?? '';
  });

  readonly label = computed(() => LABELS[this.segment()] ?? this.segment());
}
```

- [ ] **Step 2.2: Commit**

```bash
git add src/app/ui/crumb-nav.component.ts
git commit -m "feat(ui): add router-aware CrumbNav"
```

---

## Task 3: DecoRule component

**Files:**
- Create: `src/app/ui/deco-rule.component.ts`

- [ ] **Step 3.1: Implement DecoRule**

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-deco-rule',
  template: `<div class="deco-rule"><span class="diamond"></span></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecoRule {}
```

(Styles already in `tokens.css`.)

- [ ] **Step 3.2: Commit**

```bash
git add src/app/ui/deco-rule.component.ts
git commit -m "feat(ui): add DecoRule component"
```

---

## Task 4: Home page

**Files:**
- Modify: `src/app/pages/home/home.component.ts`
- Create: `src/app/pages/home/home.component.html`
- Create: `src/app/pages/home/home.component.css`

- [ ] **Step 4.1: Copy CSS from design prototype**

Copy all CSS rules from `design/home.html` (the `<style>` block contents) into `src/app/pages/home/home.component.css`. The file already shares tokens via `tokens.css`. **Do not** include the `body` and global selectors — only the page-scoped rules (`main`, `.hero`, `.folio`, etc.).

- [ ] **Step 4.2: Create the template**

`src/app/pages/home/home.component.html`:

```html
<main>
  <section class="hero">
    <div class="hero-text">
      <div class="hero-meta reveal reveal-1">
        <span class="eyebrow">Volume I · MMXXVI</span>
        <span class="dot"></span>
        <span class="roman">A field guide</span>
      </div>

      <h1 class="reveal reveal-2">
        <span class="line">The Signals</span>
        <span class="line resonance">Codex.</span>
      </h1>

      <p class="hero-lede reveal reveal-3">
        Two demonstrations of <strong>Angular Signals</strong> and the new
        <strong>Signal Forms</strong> API. Reactivity without subscriptions.
        Forms without ceremony.
      </p>
    </div>

    <aside class="rune-stack reveal reveal-4">
      <div class="rune-card">
        <div class="label">From the margins</div>
        <p class="quote">No <code>subscribe</code>. No <code>takeUntil</code>. No <code>ngOnDestroy</code>. The model is a signal, the form is a function, the rest is consequence.</p>
      </div>
    </aside>
  </section>

  <section class="folios">
    <a routerLink="/forge" class="folio left reveal reveal-3">
      <div class="numeral">I.</div>
      <h2>
        Hero Forge
        <span class="sub">— forms made of signals</span>
      </h2>
      <app-deco-rule />
      <p>
        Forge a champion of the realm: name, race, class, attributes, and a
        backstory inscribed in your own hand. Demonstrates nested fields,
        synchronous and asynchronous validation, and two custom controls.
      </p>
      <ul class="features">
        <li>form() &amp; nested groups</li>
        <li>sync · async validation</li>
        <li>custom controls (RacePicker, StatSlider)</li>
        <li>autosave via effect()</li>
      </ul>
      <span class="enter">Enter the forge <span class="arrow">→</span></span>
    </a>

    <a routerLink="/resonance" class="folio right reveal reveal-4">
      <div class="numeral">II.</div>
      <h2>
        The Resonance
        <span class="sub">— three concentric echoes</span>
      </h2>
      <app-deco-rule />
      <p>
        A primal sigil of three orbs, each tied to the next by a chain of
        computed signals. Cast the spell — the rings ripple, the derived
        values cascade, and the air bursts into sparks.
      </p>
      <ul class="features">
        <li>signal() · computed() · effect()</li>
        <li>chained derivations</li>
        <li>SVG geometry bound to state</li>
        <li>ripple waves from pure CSS</li>
      </ul>
      <span class="enter">Cast the spell <span class="arrow">→</span></span>
    </a>
  </section>

  <footer class="meta reveal reveal-5">
    <div class="left">
      <span>Angular 21.2</span>
      <span>·</span>
      <span>&#64;angular/forms/signals</span>
    </div>
    <div class="right">
      <span class="blink"></span>
      <span>signals · live</span>
    </div>
  </footer>
</main>
```

- [ ] **Step 4.3: Update HomeComponent class**

`src/app/pages/home/home.component.ts`:

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecoRule } from '../../ui/deco-rule.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DecoRule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
```

- [ ] **Step 4.4: Run dev server and verify the home page renders**

Run: `pnpm start`

Open `http://localhost:4200/` — should match `design/home.html` visually. Click each folio card — they should navigate to `/forge` and `/resonance` (currently stubs).

- [ ] **Step 4.5: Commit**

```bash
git add src/app/pages/home
git commit -m "feat(home): implement landing page"
```

---

## Task 5: Hero domain model

**Files:**
- Create: `src/app/pages/forge/hero.model.ts`

- [ ] **Step 5.1: Define types and constants**

```ts
export type Race = 'human' | 'elf' | 'dwarf' | 'orc';
export type HeroClass = 'warrior' | 'mage' | 'rogue' | 'paladin';
export type Origin = 'frost' | 'library' | 'exile' | 'pit' | 'star';

export interface HeroStats {
  strength: number;
  agility: number;
  intellect: number;
  endurance: number;
}

export interface HeroBackstory {
  origin: Origin;
  biography: string;
}

export interface Hero {
  name: string;
  race: Race;
  heroClass: HeroClass;
  stats: HeroStats;
  backstory: HeroBackstory;
}

export const TOTAL_POINTS = 20;
export const MIN_STAT = 1;

export const RACES: readonly Race[] = ['human', 'elf', 'dwarf', 'orc'] as const;
export const CLASSES: readonly HeroClass[] = ['warrior', 'mage', 'rogue', 'paladin'] as const;
export const ORIGINS: readonly Origin[] = ['frost', 'library', 'exile', 'pit', 'star'] as const;
export const STAT_KEYS: readonly (keyof HeroStats)[] = ['strength', 'agility', 'intellect', 'endurance'] as const;

export const RACE_LABELS: Record<Race, string> = {
  human: 'Human',
  elf:   'Elf',
  dwarf: 'Dwarf',
  orc:   'Orc',
};

export const RACE_GLYPHS: Record<Race, string> = {
  human: '☉',
  elf:   '⌬',
  dwarf: '⚒',
  orc:   '☠',
};

export const RACE_BONUSES: Record<Race, Partial<HeroStats>> = {
  human: { strength: 1, agility: 1, intellect: 1, endurance: 1 },
  elf:   { agility: 3, intellect: 2 },
  dwarf: { strength: 2, endurance: 3 },
  orc:   { strength: 3, endurance: 2 },
};

export const RACE_BONUS_LABELS: Record<Race, string> = {
  human: '+1 all',
  elf:   '+3 agi · +2 int',
  dwarf: '+2 str · +3 end',
  orc:   '+3 str · +2 end',
};

export const CLASS_LABELS: Record<HeroClass, string> = {
  warrior: 'Warrior',
  mage:    'Mage',
  rogue:   'Rogue',
  paladin: 'Paladin',
};

export const STAT_LABELS: Record<keyof HeroStats, string> = {
  strength:  'Strength',
  agility:   'Agility',
  intellect: 'Intellect',
  endurance: 'Endurance',
};

export const ORIGIN_LABELS: Record<Origin, string> = {
  frost:   'Born in a frost-bitten village',
  library: 'Raised in the floating libraries',
  exile:   'Exiled from the obsidian court',
  pit:     'Forged in the dragon-pits',
  star:    'Found beneath a fallen star',
};

export const RACE_LORE: Record<Race, string> = {
  human: 'children of the cobbled cities',
  elf:   'children of the silver wood',
  dwarf: 'sons of the deep forge',
  orc:   'kin of the broken plains',
};

export const ORIGIN_ACTIONS: Record<Origin, string> = {
  frost:   'who survived the longest winter',
  library: 'who read the forbidden chapter',
  exile:   'who returned from the obsidian court',
  pit:     'who wrestled the dragon and lived',
  star:    'who fell from the night sky as a child',
};

export const INITIAL_HERO: Hero = {
  name: '',
  race: 'human',
  heroClass: 'warrior',
  stats: { strength: 5, agility: 5, intellect: 5, endurance: 5 },
  backstory: { origin: 'frost', biography: '' },
};

export function totalStat(base: number, race: Race, key: keyof HeroStats): number {
  return base + (RACE_BONUSES[race][key] ?? 0);
}

export function spentPoints(stats: HeroStats): number {
  return stats.strength + stats.agility + stats.intellect + stats.endurance;
}

export function remainingPoints(stats: HeroStats): number {
  return TOTAL_POINTS - spentPoints(stats);
}
```

- [ ] **Step 5.2: Commit**

```bash
git add src/app/pages/forge/hero.model.ts
git commit -m "feat(forge): define Hero domain model and lore tables"
```

---

## Task 6: HeroNameService (fake async uniqueness check) — TDD

**Files:**
- Create: `src/app/pages/forge/hero-name.service.ts`
- Create: `src/app/pages/forge/hero-name.service.spec.ts`

- [ ] **Step 6.1: Write the failing test**

`src/app/pages/forge/hero-name.service.spec.ts`:

```ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { HeroNameService } from './hero-name.service';

describe('HeroNameService', () => {
  let service: HeroNameService;

  beforeEach(() => {
    vi.useFakeTimers();
    service = new HeroNameService();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns true (available) for a fresh name', async () => {
    const promise = service.checkAvailability('Lyra');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: true });
  });

  it('returns false (taken) for a known legendary name (case-insensitive)', async () => {
    const promise = service.checkAvailability('aragorn');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: false });
  });

  it('returns false (taken) for "Gandalf"', async () => {
    const promise = service.checkAvailability('Gandalf');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: false });
  });

  it('treats whitespace and casing the same', async () => {
    const promise = service.checkAvailability('  GANDALF  ');
    await vi.advanceTimersByTimeAsync(700);
    await expect(promise).resolves.toEqual({ available: false });
  });
});
```

- [ ] **Step 6.2: Run test to verify it fails**

Run: `pnpm test --run hero-name.service.spec.ts`
Expected: FAIL with "Cannot find module './hero-name.service'"

- [ ] **Step 6.3: Implement the service**

`src/app/pages/forge/hero-name.service.ts`:

```ts
import { Injectable } from '@angular/core';

const LEGENDARY_NAMES: ReadonlySet<string> = new Set([
  'aragorn',
  'gandalf',
  'frodo',
  'legolas',
  'gimli',
  'arthur',
  'merlin',
  'lyra stormbloom',
]);

const FAKE_LATENCY_MS = 600;

export interface NameAvailability {
  readonly available: boolean;
}

@Injectable({ providedIn: 'root' })
export class HeroNameService {
  checkAvailability(name: string): Promise<NameAvailability> {
    const normalized = name.trim().toLowerCase();
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ available: !LEGENDARY_NAMES.has(normalized) });
      }, FAKE_LATENCY_MS);
    });
  }
}
```

- [ ] **Step 6.4: Run test to verify it passes**

Run: `pnpm test --run hero-name.service.spec.ts`
Expected: 4 PASS

- [ ] **Step 6.5: Commit**

```bash
git add src/app/pages/forge/hero-name.service.ts src/app/pages/forge/hero-name.service.spec.ts
git commit -m "feat(forge): add HeroNameService with fake async uniqueness check"
```

---

## Task 7: HeroStorageService (localStorage) — TDD

**Files:**
- Create: `src/app/pages/forge/hero-storage.service.ts`
- Create: `src/app/pages/forge/hero-storage.service.spec.ts`

- [ ] **Step 7.1: Write the failing test**

`src/app/pages/forge/hero-storage.service.spec.ts`:

```ts
import { describe, it, expect, beforeEach } from 'vitest';
import { HeroStorageService } from './hero-storage.service';
import { INITIAL_HERO, type Hero } from './hero.model';

describe('HeroStorageService', () => {
  let service: HeroStorageService;

  beforeEach(() => {
    localStorage.clear();
    service = new HeroStorageService();
  });

  it('returns null when no hero is stored', () => {
    expect(service.load()).toBeNull();
  });

  it('round-trips a hero through save/load', () => {
    const hero: Hero = { ...INITIAL_HERO, name: 'Lyra' };
    service.save(hero);
    expect(service.load()).toEqual(hero);
  });

  it('returns null on corrupted JSON', () => {
    localStorage.setItem('signals-codex.hero', '{not valid json');
    expect(service.load()).toBeNull();
  });
});
```

- [ ] **Step 7.2: Run test to verify it fails**

Run: `pnpm test --run hero-storage.service.spec.ts`
Expected: FAIL with "Cannot find module './hero-storage.service'"

- [ ] **Step 7.3: Implement the service**

`src/app/pages/forge/hero-storage.service.ts`:

```ts
import { Injectable } from '@angular/core';
import type { Hero } from './hero.model';

const STORAGE_KEY = 'signals-codex.hero';

@Injectable({ providedIn: 'root' })
export class HeroStorageService {
  save(hero: Hero): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hero));
  }

  load(): Hero | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Hero;
    } catch {
      return null;
    }
  }
}
```

- [ ] **Step 7.4: Run test to verify it passes**

Run: `pnpm test --run hero-storage.service.spec.ts`
Expected: 3 PASS

- [ ] **Step 7.5: Commit**

```bash
git add src/app/pages/forge/hero-storage.service.ts src/app/pages/forge/hero-storage.service.spec.ts
git commit -m "feat(forge): add HeroStorageService with safe load fallback"
```

---

## Task 8: RacePicker custom control

**Files:**
- Create: `src/app/pages/forge/controls/race-picker.component.ts`
- Create: `src/app/pages/forge/controls/race-picker.component.css`

- [ ] **Step 8.1: Implement RacePicker as FormValueControl<Race>**

`src/app/pages/forge/controls/race-picker.component.ts`:

```ts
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
          <div class="glyph">{{ glyphs[race] }}</div>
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
```

- [ ] **Step 8.2: Add styles**

Copy the `.race-grid`, `.race-card`, `.race-card .glyph`, `.race-card .name`, `.race-card .bonus`, and `.race-card[data-selected="..."]` rules from `design/forms.html` into `src/app/pages/forge/controls/race-picker.component.css`.

- [ ] **Step 8.3: Commit**

```bash
git add src/app/pages/forge/controls/race-picker.component.ts src/app/pages/forge/controls/race-picker.component.css
git commit -m "feat(forge): add RacePicker custom FormValueControl"
```

---

## Task 9: StatSlider custom control

**Files:**
- Create: `src/app/pages/forge/controls/stat-slider.component.ts`
- Create: `src/app/pages/forge/controls/stat-slider.component.css`

- [ ] **Step 9.1: Implement StatSlider**

`src/app/pages/forge/controls/stat-slider.component.ts`:

```ts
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
        <button type="button" (click)="dec()" [disabled]="value() <= min()" [attr.aria-label]="'Decrease ' + label()">−</button>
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
  readonly min = input<number>(1);
  readonly max = input<number>(15);
  readonly canIncrement = input<boolean>(true);

  protected readonly total = computed(() => this.value() + this.bonus());
  protected readonly percent = computed(() => (this.total() * 100) / 30);

  protected inc(): void {
    if (this.canIncrement()) this.value.update(v => v + 1);
  }

  protected dec(): void {
    if (this.value() > this.min()) this.value.update(v => v - 1);
  }
}
```

- [ ] **Step 9.2: Add styles**

Copy the `.stat-row`, `.stat-row .label`, `.stat-row .bar`, `.stat-row .controls` rules from `design/forms.html` into `src/app/pages/forge/controls/stat-slider.component.css`.

- [ ] **Step 9.3: Commit**

```bash
git add src/app/pages/forge/controls/stat-slider.component.ts src/app/pages/forge/controls/stat-slider.component.css
git commit -m "feat(forge): add StatSlider custom FormValueControl"
```

---

## Task 10: CharacterSheet preview component

**Files:**
- Create: `src/app/pages/forge/character-sheet.component.ts`

- [ ] **Step 10.1: Implement CharacterSheet**

```ts
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecoRule } from '../../ui/deco-rule.component';
import {
  CLASS_LABELS, RACE_LABELS, RACE_LORE, ORIGIN_ACTIONS, STAT_KEYS, STAT_LABELS,
  totalStat, type Hero,
} from './hero.model';

@Component({
  selector: 'app-character-sheet',
  imports: [DecoRule],
  template: `
    <aside class="sheet reveal reveal-3">
      <svg class="crest" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="crestG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ff6b35" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#c8344c" stop-opacity="0.5"/>
          </linearGradient>
        </defs>
        <path d="M50 4 L88 22 L88 56 Q88 82 50 96 Q12 82 12 56 L12 22 Z"
              fill="url(#crestG)" stroke="#d4a84b" stroke-width="1.2"/>
        <text x="50" y="62" text-anchor="middle" font-family="Cormorant Garamond" font-size="36" fill="#f4e9c8" font-style="italic">{{ initial() }}</text>
      </svg>

      <div class="hero-name">{{ displayName() }}</div>
      <div class="hero-class">{{ raceLabel() }} · {{ classLabel() }}</div>

      <app-deco-rule />

      <div class="stats-mini">
        @for (stat of statKeys; track stat) {
          <div class="row">
            <span>{{ statShort(stat) }}</span>
            <div class="bar"><div class="fill" [style.width.%]="statPercent(stat)"></div></div>
            <span class="v">{{ statTotal(stat) }}</span>
          </div>
        }
      </div>

      <app-deco-rule />

      <p class="backstory-snip">{{ backstoryPreview() }}</p>

      <div class="sheet-foot">
        <span>v.001</span>
        <span>auto-saved</span>
      </div>
    </aside>
  `,
  styles: [`
    :host { display: contents; }
    .sheet { position: sticky; top: 3rem; border: var(--rule); background: linear-gradient(180deg, color-mix(in oklab, var(--ink-deep) 85%, transparent), color-mix(in oklab, var(--ink-void) 70%, transparent)); padding: 2rem; }
    .crest { width: 84px; height: 84px; margin: 0 auto 1rem; display: block; }
    .hero-name { text-align: center; font-family: var(--font-display); font-size: 2.4rem; line-height: 1.05; margin-bottom: 0.25rem; color: var(--parchment); }
    .hero-class { text-align: center; font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.5rem; }
    .stats-mini { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
    .stats-mini .row { display: grid; grid-template-columns: 90px 1fr auto; align-items: center; gap: 0.75rem; font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--parchment-dim); }
    .stats-mini .bar { height: 4px; background: color-mix(in oklab, var(--ink-void) 80%, transparent); position: relative; }
    .stats-mini .bar .fill { position: absolute; inset: 0; background: linear-gradient(90deg, var(--ember), var(--gold)); transition: width 0.4s ease; }
    .stats-mini .v { color: var(--parchment); font-weight: 500; }
    .backstory-snip { font-family: var(--font-body); font-size: 0.92rem; line-height: 1.65; color: var(--parchment); font-weight: 300; border-left: 2px solid var(--gold); padding-left: 1rem; margin: 0; }
    .backstory-snip::before { content: '“'; color: var(--gold); font-family: var(--font-display); font-size: 1.2em; margin-right: 0.1em; }
    .backstory-snip::after  { content: '”'; color: var(--gold); font-family: var(--font-display); font-size: 1.2em; margin-left: 0.1em; }
    .sheet-foot { margin-top: 1.5rem; display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--parchment-dim); }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterSheet {
  readonly hero = input.required<Hero>();

  protected readonly statKeys = STAT_KEYS;

  protected readonly displayName = computed(() => this.hero().name?.trim() || 'Nameless');
  protected readonly initial = computed(() => this.displayName().charAt(0).toUpperCase());
  protected readonly raceLabel = computed(() => RACE_LABELS[this.hero().race]);
  protected readonly classLabel = computed(() => CLASS_LABELS[this.hero().heroClass]);

  protected readonly backstoryPreview = computed(() => {
    const h = this.hero();
    const written = h.backstory.biography?.trim();
    if (written) {
      return written.length > 160 ? written.slice(0, 157) + '…' : written;
    }
    const race = RACE_LORE[h.race];
    const action = ORIGIN_ACTIONS[h.backstory.origin];
    const name = h.name?.trim() || 'a nameless one';
    return `Of all the ${race}, ${name} was the only ${h.heroClass} ${action}.`;
  });

  protected statTotal(key: keyof Hero['stats']): number {
    return totalStat(this.hero().stats[key], this.hero().race, key);
  }

  protected statPercent(key: keyof Hero['stats']): number {
    return Math.min(100, (this.statTotal(key) * 100) / 18);
  }

  protected statShort(key: keyof Hero['stats']): string {
    return STAT_LABELS[key].slice(0, 3).toUpperCase();
  }
}
```

- [ ] **Step 10.2: Commit**

```bash
git add src/app/pages/forge/character-sheet.component.ts
git commit -m "feat(forge): add CharacterSheet preview with computed backstory"
```

---

## Task 11: ForgeComponent — wire up the Signal Form

**Files:**
- Modify: `src/app/pages/forge/forge.component.ts`
- Create: `src/app/pages/forge/forge.component.html`
- Create: `src/app/pages/forge/forge.component.css`

- [ ] **Step 11.1: Copy CSS from design prototype**

Copy all page-scoped CSS rules (everything inside `<style>`) from `design/forms.html` into `src/app/pages/forge/forge.component.css`. **Skip** the `body` and global selectors. **Skip** the rules that belong to the now-extracted controls (`.race-grid`, `.race-card`, `.stat-row`, etc.) — those live in the control components' CSS.

- [ ] **Step 11.2: Implement the component class**

Replace `src/app/pages/forge/forge.component.ts`:

```ts
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, type Signal } from '@angular/core';
import { resource } from '@angular/core';
import {
  form, FormField, required, minLength, maxLength, validate, validateAsync, submit,
} from '@angular/forms/signals';
import { CharacterSheet } from './character-sheet.component';
import { RacePicker } from './controls/race-picker.component';
import { StatSlider } from './controls/stat-slider.component';
import { HeroNameService } from './hero-name.service';
import { HeroStorageService } from './hero-storage.service';
import {
  CLASSES, CLASS_LABELS, ORIGINS, ORIGIN_LABELS, STAT_KEYS, STAT_LABELS,
  TOTAL_POINTS, INITIAL_HERO, RACE_BONUSES,
  remainingPoints, type Hero, type HeroStats,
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

  protected readonly classes = CLASSES;
  protected readonly classLabels = CLASS_LABELS;
  protected readonly origins = ORIGINS;
  protected readonly originLabels = ORIGIN_LABELS;
  protected readonly statKeys = STAT_KEYS;
  protected readonly statLabels = STAT_LABELS;
  protected readonly totalPoints = TOTAL_POINTS;

  readonly heroModel = signal<Hero>(this.storage.load() ?? structuredClone(INITIAL_HERO));

  readonly heroForm = form(this.heroModel, (path) => {
    required(path.name, { message: 'A name is required' });
    minLength(path.name, 2, { message: 'At least 2 characters' });

    validateAsync(path.name, {
      params: ({ value }) => {
        const name = value().trim();
        return name.length >= 2 ? name : undefined;
      },
      factory: (nameSignal: Signal<string | undefined>) => resource({
        params: () => nameSignal(),
        loader: async ({ params: name }) => {
          if (!name) return undefined;
          return this.nameService.checkAvailability(name);
        },
      }),
      onSuccess: (result) =>
        result?.available
          ? null
          : { kind: 'nameTaken', message: 'That name already lives in the chronicles' },
      onError: () => ({ kind: 'serverError', message: 'Could not verify name' }),
    });

    validate(path.stats, ({ value }) => {
      const stats = value();
      const remaining = remainingPoints(stats);
      if (remaining < 0) {
        return { kind: 'overSpent', message: `Spent ${-remaining} more than allowed` };
      }
      return null;
    });

    required(path.backstory.origin, { message: 'Choose an origin' });
    minLength(path.backstory.biography, 0, { message: '' });
    maxLength(path.backstory.biography, 280, { message: 'Max 280 characters' });
  });

  readonly remaining = computed(() => remainingPoints(this.heroModel().stats));
  readonly canIncrement = computed(() => this.remaining() > 0);

  readonly bonus = (key: keyof HeroStats) =>
    computed(() => RACE_BONUSES[this.heroModel().race][key] ?? 0);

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
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.heroForm, {
      action: async () => {
        const h = this.heroModel();
        alert(`${h.name} the ${h.heroClass} steps into legend.`);
      },
    });
  }
}
```

- [ ] **Step 11.3: Create the template**

`src/app/pages/forge/forge.component.html`:

```html
<main>
  <header class="forge-header reveal reveal-1">
    <div class="titling">
      <div class="eyebrow">Folio I · Forms made of signals</div>
      <h1>Forge of <span class="em">Champions</span></h1>
      <p class="lede">
        Inscribe a hero's name, choose their bloodline, distribute the
        twenty points granted at birth, and pen their origin in the margins.
      </p>
    </div>
    <div class="status-badge">
      <div class="row" [class.invalid]="heroForm().invalid()">
        <span>form</span>
        <strong>{{ heroForm().valid() ? 'valid' : (heroForm().pending() ? 'pending' : 'invalid') }}</strong>
      </div>
      <div class="row" [class.pending]="heroForm.name().pending()">
        <span>name</span>
        <strong>{{ heroForm.name().pending() ? 'checking…' : (heroForm.name().valid() ? 'unique' : 'invalid') }}</strong>
      </div>
      <div class="row" [class.invalid]="remaining() < 0">
        <span>points</span>
        <strong>{{ totalPoints - remaining() }} / {{ totalPoints }}</strong>
      </div>
    </div>
  </header>

  <form class="forge-grid" novalidate (submit)="onSubmit($event)">
    <section class="panel reveal reveal-2">

      <!-- 1. Name -->
      <div class="field-group">
        <div class="group-label">
          <span class="num">i.</span>
          <span class="name">A name <span class="it">to be remembered</span></span>
          <span class="line"></span>
        </div>
        <div class="input-shell">
          <span class="icon">⌬</span>
          <input type="text" placeholder="Whisper a name…" [formField]="heroForm.name" aria-label="Hero name" />
        </div>
        <div class="field-meta">
          @if (heroForm.name().pending()) {
            <span class="pending">checking the chronicles…</span>
          } @else if (heroForm.name().touched() && heroForm.name().invalid()) {
            <span class="err">{{ heroForm.name().errors()[0].message }}</span>
          } @else if (heroForm.name().valid() && heroForm.name().value().length > 0) {
            <span class="ok">✓ unique in the chronicles</span>
          } @else {
            <span>min 2 · async check</span>
          }
          <span>min 2 · async check</span>
        </div>
      </div>

      <!-- 2. Race (custom RacePicker) -->
      <div class="field-group">
        <div class="group-label">
          <span class="num">ii.</span>
          <span class="name">Bloodline <span class="it">— a custom Control</span></span>
          <span class="line"></span>
        </div>
        <app-race-picker [formField]="heroForm.race" />
      </div>

      <!-- 3. Class (native select) -->
      <div class="field-group">
        <div class="group-label">
          <span class="num">iii.</span>
          <span class="name">Vocation</span>
          <span class="line"></span>
        </div>
        <div class="input-shell">
          <span class="icon">§</span>
          <select [formField]="heroForm.heroClass" aria-label="Class">
            @for (cls of classes; track cls) {
              <option [value]="cls">{{ classLabels[cls] }}</option>
            }
          </select>
        </div>
      </div>

      <!-- 4. Stats (nested group + custom StatSlider) -->
      <div class="field-group">
        <div class="group-label">
          <span class="num">iv.</span>
          <span class="name">Attributes <span class="it">— custom StatSlider</span></span>
          <span class="line"></span>
        </div>
        <div class="stats-block">
          @for (key of statKeys; track key) {
            <app-stat-slider
              [formField]="heroForm.stats[key]"
              [label]="statLabels[key]"
              [bonus]="bonus(key)()"
              [canIncrement]="canIncrement()"
            />
          }
        </div>
        <div class="points-counter" [class.over]="remaining() < 0">
          <span class="label">Points remaining</span>
          <span class="value">{{ remaining() }} / {{ totalPoints }}</span>
        </div>
        @if (heroForm.stats().invalid()) {
          <div class="field-meta">
            <span class="err">{{ heroForm.stats().errors()[0].message }}</span>
          </div>
        }
      </div>

      <!-- 5. Backstory (nested group) -->
      <div class="field-group">
        <div class="group-label">
          <span class="num">v.</span>
          <span class="name">Backstory <span class="it">— a nested group</span></span>
          <span class="line"></span>
        </div>
        <div class="nested-group">
          <div class="nested-label">field.backstory ↳</div>

          <div class="field-group">
            <div class="input-shell">
              <span class="icon">▲</span>
              <select [formField]="heroForm.backstory.origin" aria-label="Origin">
                @for (origin of origins; track origin) {
                  <option [value]="origin">{{ originLabels[origin] }}</option>
                }
              </select>
            </div>
          </div>

          <div class="field-group" style="margin-bottom:0">
            <div class="input-shell">
              <textarea
                [formField]="heroForm.backstory.biography"
                placeholder="Pen the chapter of their youth, or leave it to the loremaster…"
                aria-label="Biography"
              ></textarea>
            </div>
            <div class="field-meta">
              <span>{{ biographyLength() }} / 280</span>
              @if (heroForm.backstory.biography().invalid()) {
                <span class="err">{{ heroForm.backstory.biography().errors()[0].message }}</span>
              }
            </div>
          </div>
        </div>
      </div>

      <div class="submit-row">
        <button class="btn btn-ember" type="submit" [disabled]="heroForm().invalid() || heroForm().pending()">
          <span>⚔ Forge the champion</span>
        </button>
        @if (showSaveBlip()) {
          <span class="save-blip">Inscribed in the codex</span>
        }
      </div>

    </section>

    <app-character-sheet [hero]="heroModel()" />
  </form>
</main>
```

- [ ] **Step 11.4: Run dev server and visually verify**

Run: `pnpm start`

Open `http://localhost:4200/forge`. Verify:
1. The form renders matching `design/forms.html`.
2. Type a 1-character name → red error appears under the name field.
3. Type "Aragorn" → after ~600ms a "name already lives" error appears, status badge shows `pending` then `invalid`.
4. Type "Lyra" → status flips to `unique`.
5. Click race cards → selection moves, bonuses update under stat names, character sheet on the right reflects the new race.
6. Click +/− on stats → values change, points counter updates, character sheet updates.
7. Spend > 20 points (use `+` until disabled) → counter goes red, submit disabled, validation message under stats.
8. Type biography → character sheet's quote replaces the generated prologue.
9. Refresh page → form reloads with last values.
10. "Inscribed in the codex" blips on every change.
11. Submit → alert appears.

- [ ] **Step 11.5: Commit**

```bash
git add src/app/pages/forge/forge.component.ts src/app/pages/forge/forge.component.html src/app/pages/forge/forge.component.css
git commit -m "feat(forge): wire up Signal Form with sync, async and cross-field validation"
```

---

## Task 12: Resonance signal logic — TDD

**Files:**
- Create: `src/app/pages/resonance/resonance.signals.ts`
- Create: `src/app/pages/resonance/resonance.signals.spec.ts`

- [ ] **Step 12.1: Write the failing test**

`src/app/pages/resonance/resonance.signals.spec.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { harmonicOf, echoOf, randomSeed } from './resonance.signals';

describe('resonance.signals', () => {
  describe('harmonicOf', () => {
    it('multiplies seed by 1.4 and rounds to int', () => {
      TestBed.runInInjectionContext(() => {
        const seed = signal(60);
        const harmonic = harmonicOf(seed);
        expect(harmonic()).toBe(84);
      });
    });

    it('reacts to seed changes', () => {
      TestBed.runInInjectionContext(() => {
        const seed = signal(60);
        const harmonic = harmonicOf(seed);
        seed.set(100);
        expect(harmonic()).toBe(140);
      });
    });
  });

  describe('echoOf', () => {
    it('combines harmonic with sine modulation', () => {
      TestBed.runInInjectionContext(() => {
        const seed = signal(60);
        const harmonic = harmonicOf(seed);
        const echo = echoOf(seed, harmonic);
        // 84 + sin(6) * 30 ≈ 84 + (-8.38) ≈ 76
        expect(echo()).toBe(76);
      });
    });
  });

  describe('randomSeed', () => {
    it('returns a number in [40, 220]', () => {
      for (let i = 0; i < 100; i++) {
        const v = randomSeed();
        expect(v).toBeGreaterThanOrEqual(40);
        expect(v).toBeLessThanOrEqual(220);
        expect(Number.isInteger(v)).toBe(true);
      }
    });
  });
});
```

- [ ] **Step 12.2: Run test to verify it fails**

Run: `pnpm test --run resonance.signals.spec.ts`
Expected: FAIL with "Cannot find module './resonance.signals'"

- [ ] **Step 12.3: Implement the signals**

`src/app/pages/resonance/resonance.signals.ts`:

```ts
import { computed, type Signal } from '@angular/core';

export function harmonicOf(seed: Signal<number>): Signal<number> {
  return computed(() => Math.round(seed() * 1.4));
}

export function echoOf(seed: Signal<number>, harmonic: Signal<number>): Signal<number> {
  return computed(() => Math.round(harmonic() + Math.sin(seed() / 10) * 30));
}

export function randomSeed(): number {
  return Math.floor(40 + Math.random() * 181);
}
```

- [ ] **Step 12.4: Run test to verify it passes**

Run: `pnpm test --run resonance.signals.spec.ts`
Expected: 4 PASS

- [ ] **Step 12.5: Commit**

```bash
git add src/app/pages/resonance/resonance.signals.ts src/app/pages/resonance/resonance.signals.spec.ts
git commit -m "feat(resonance): add tested signal chain logic"
```

---

## Task 13: ResonanceComponent

**Files:**
- Modify: `src/app/pages/resonance/resonance.component.ts`
- Create: `src/app/pages/resonance/resonance.component.html`
- Create: `src/app/pages/resonance/resonance.component.css`

- [ ] **Step 13.1: Copy CSS from design prototype**

Copy all page-scoped CSS rules (inside `<style>`) from `design/signals.html` into `src/app/pages/resonance/resonance.component.css`. **Skip** `body` and global selectors.

- [ ] **Step 13.2: Implement the component class**

`src/app/pages/resonance/resonance.component.ts`:

```ts
import {
  ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, signal,
} from '@angular/core';
import { harmonicOf, echoOf, randomSeed } from './resonance.signals';

interface LogEntry {
  readonly ts: string;
  readonly value: number;
}

const MAX_LOG = 5;

@Component({
  selector: 'app-resonance',
  templateUrl: './resonance.component.html',
  styleUrl: './resonance.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResonanceComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly seed = signal<number>(60);
  readonly harmonic = harmonicOf(this.seed);
  readonly echo = echoOf(this.seed, this.harmonic);

  readonly autoPulse = signal<boolean>(true);
  readonly log = signal<readonly LogEntry[]>([]);
  readonly rippleKey = signal<number>(0);

  private interval: ReturnType<typeof setInterval> | undefined;

  constructor() {
    effect(() => {
      const value = this.seed();
      this.log.update(prev => [
        { ts: this.formatTime(new Date()), value },
        ...prev,
      ].slice(0, MAX_LOG));
      this.rippleKey.update(k => k + 1);
    });

    effect(() => {
      const auto = this.autoPulse();
      if (this.interval) clearInterval(this.interval);
      if (auto) {
        this.interval = setInterval(() => this.cast(), 4000);
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.interval) clearInterval(this.interval);
    });
  }

  cast(): void {
    this.seed.set(randomSeed());
  }

  toggleAuto(): void {
    this.autoPulse.update(v => !v);
  }

  private formatTime(d: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
}
```

- [ ] **Step 13.3: Create the template**

`src/app/pages/resonance/resonance.component.html`:

```html
<main>
  <header class="res-header reveal reveal-1">
    <div class="eyebrow">Folio II · Pure signals &amp; effects</div>
    <h1>The <span class="em">Resonance</span></h1>
    <p class="lede">A primal sigil of three orbs — one signal, two computed, one effect, and a small storm of light.</p>
  </header>

  <div class="res-grid">

    <!-- LEFT: readout -->
    <aside class="panel reveal reveal-2">
      <div class="panel-title">∿ readout</div>

      <div class="signal-row seed">
        <div class="name">
          <span class="kind signal">signal</span>
          <span class="id">seed</span>
        </div>
        <div class="formula">signal&lt;number&gt;(60)</div>
        <div class="value">{{ seed() }}</div>
      </div>

      <div class="arrow-down">harmonic = round(seed · 1.4)</div>

      <div class="signal-row harmonic">
        <div class="name">
          <span class="kind computed">computed</span>
          <span class="id">harmonic</span>
        </div>
        <div class="formula">() ⇒ round(seed() * 1.4)</div>
        <div class="value">{{ harmonic() }}</div>
      </div>

      <div class="arrow-down">echo = harmonic + sin(seed)</div>

      <div class="signal-row echo">
        <div class="name">
          <span class="kind computed">computed</span>
          <span class="id">echo</span>
        </div>
        <div class="formula">() ⇒ harmonic() + sin(seed()/10)·30</div>
        <div class="value">{{ echo() }}</div>
      </div>
    </aside>

    <!-- MIDDLE: stage -->
    <div class="stage reveal reveal-3" aria-label="Three orbs whose radii are bound to seed, harmonic and echo signals">
      <svg viewBox="0 0 720 405">
        <defs>
          <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" class="arrow-head"/>
          </marker>
        </defs>

        <line x1="40" y1="200" x2="680" y2="200" stroke="#d4a84b" stroke-width="0.4" stroke-dasharray="2 6" opacity="0.4"/>
        <line class="connector" x1="190" y1="200" x2="290" y2="200" marker-end="url(#arrowhead)"/>
        <line class="connector" x1="430" y1="200" x2="530" y2="200" marker-end="url(#arrowhead)"/>

        <circle class="orb seed-orb" cx="120" cy="200" [attr.r]="seed() * 0.75"/>
        <text class="orb-label" x="120" y="320" text-anchor="middle">SEED · signal</text>
        <text class="orb-value" x="120" y="340" text-anchor="middle">{{ seed() }}</text>
        <text class="formula-label" x="120" y="80" text-anchor="middle">signal&lt;number&gt;</text>

        <circle class="orb harmonic-orb" cx="360" cy="200" [attr.r]="harmonic() * 0.75"/>
        <text class="orb-label" x="360" y="320" text-anchor="middle">HARMONIC · computed</text>
        <text class="orb-value" x="360" y="340" text-anchor="middle">{{ harmonic() }}</text>
        <text class="formula-label" x="360" y="80" text-anchor="middle">() ⇒ seed() * 1.4</text>

        <circle class="orb echo-orb" cx="600" cy="200" [attr.r]="echo() * 0.75"/>
        <text class="orb-label" x="600" y="320" text-anchor="middle">ECHO · computed</text>
        <text class="orb-value" x="600" y="340" text-anchor="middle">{{ echo() }}</text>
        <text class="formula-label" x="600" y="80" text-anchor="middle">() ⇒ harmonic() + sin(seed()/10)·30</text>

        <!-- ripples re-mounted on each seed change via [attr.data-key] -->
        <g aria-hidden="true" [attr.data-key]="rippleKey()">
          <circle class="ripple-burst seed"     cx="120" cy="200" [attr.r]="seed() * 0.75"/>
          <circle class="ripple-burst harmonic" cx="360" cy="200" [attr.r]="harmonic() * 0.75"/>
          <circle class="ripple-burst echo"     cx="600" cy="200" [attr.r]="echo() * 0.75"/>
        </g>
      </svg>
    </div>

    <!-- RIGHT: cast + log -->
    <aside class="reveal reveal-4">
      <div class="cast-block">
        <button class="big-cast" type="button" aria-label="Cast resonance" (click)="cast()">
          <span class="glyph">∿</span>
          <span class="label">Cast resonance</span>
          <span class="hint">— or wait for the auto-pulse</span>
        </button>

        <button class="pulse-toggle" type="button" (click)="toggleAuto()" [attr.aria-pressed]="autoPulse()">
          <span>auto-pulse · 4s</span>
          <span class="switch" [class.off]="!autoPulse()"></span>
        </button>

        <div class="effect-log">
          <div class="head">effect log</div>
          @for (entry of log(); track entry.ts) {
            <div class="line">
              <span class="ts">{{ entry.ts }}</span>
              <span class="ev">seed → {{ entry.value }}</span>
            </div>
          } @empty {
            <div class="line"><span class="ts">—</span><span class="ev">awaiting…</span></div>
          }
        </div>
      </div>
    </aside>

  </div>
</main>
```

- [ ] **Step 13.4: Replace the looping ripple CSS with a one-shot burst**

In `src/app/pages/resonance/resonance.component.css`, replace the `.stage .ripple` rule (which currently has `animation: ripple-out 1.6s ... infinite`) with:

```css
.stage .ripple-burst {
  fill: none;
  stroke-width: 1.5;
  transform-origin: center;
  transform-box: fill-box;
  animation: ripple-out 1.6s cubic-bezier(.16,.7,.28,1);
  opacity: 0;
}
.stage .ripple-burst.seed     { stroke: var(--ember); }
.stage .ripple-burst.harmonic { stroke: var(--gold); }
.stage .ripple-burst.echo     { stroke: var(--rune-cyan); }

@keyframes ripple-out {
  0%   { transform: scale(0.55); opacity: 0; stroke-width: 2.5; }
  15%  { opacity: 0.9; }
  100% { transform: scale(2.4);  opacity: 0; stroke-width: 0.4; }
}
```

The trick to re-trigger the animation on every seed change: the `[attr.data-key]="rippleKey()"` on the parent `<g>` doesn't actually re-mount, so we need a different approach. Use Angular's `@if` to conditionally render the burst group:

In the template, replace the ripple `<g>` with:

```html
@if (rippleKey() > 0) {
  <g aria-hidden="true">
    <circle class="ripple-burst seed"     cx="120" cy="200" [attr.r]="seed() * 0.75"/>
    <circle class="ripple-burst harmonic" cx="360" cy="200" [attr.r]="harmonic() * 0.75"/>
    <circle class="ripple-burst echo"     cx="600" cy="200" [attr.r]="echo() * 0.75"/>
  </g>
}
```

And add a re-mount mechanism in the component: between casts, briefly toggle `rippleKey` to 0:

```ts
cast(): void {
  this.rippleKey.set(0);
  queueMicrotask(() => {
    this.seed.set(randomSeed());
  });
}
```

- [ ] **Step 13.5: Run dev server and visually verify**

Run: `pnpm start`

Open `http://localhost:4200/resonance`. Verify:
1. Three orbs render with initial radii ≈ seed=60, harmonic=84, echo=76.
2. Click "Cast resonance" → orbs smoothly resize, values in left panel update, ripple bursts emit from each orb once.
3. Auto-pulse toggle: turn off → no auto changes; turn on → casts every 4s.
4. Effect log shows last 5 seed values with timestamps.
5. The orbs gently breathe (pulse animation) regardless of casting.

- [ ] **Step 13.6: Commit**

```bash
git add src/app/pages/resonance
git commit -m "feat(resonance): wire up signal chain, ripple effect and effect log"
```

---

## Task 14: Accessibility verification

**Files:** none (verification only)

- [ ] **Step 14.1: Manual keyboard navigation test**

Run dev server. For each of `/`, `/forge`, `/resonance`:
- Press Tab repeatedly. Verify focus moves visibly through every interactive element with the ember outline (`outline: 2px solid var(--ember)` from tokens.css).
- On `/forge`, verify race cards are reachable by Tab and selectable by Enter/Space.
- On `/forge`, verify stat sliders' +/− buttons are reachable and have aria-labels.
- On `/resonance`, verify "Cast resonance" and "auto-pulse" buttons are reachable.

- [ ] **Step 14.2: Color contrast spot check**

Open DevTools → Lighthouse → run accessibility audit on each page. Resolve any contrast warnings. Body text uses `--parchment` (`#f4e9c8`) on `--ink-void` (`#0a0612`) — contrast ratio is ~14:1, well above WCAG AA. Watch for `--parchment-dim` and `--gold` on dark — they should only appear on labels ≥ 14px or large display headings.

- [ ] **Step 14.3: prefers-reduced-motion test**

In DevTools → Rendering → emulate `prefers-reduced-motion: reduce`. Reload all three pages. Verify:
- Sigil stops rotating
- Candle pulse stops
- Orb breathing stops
- Ripples become near-instant
- Reveal animations are instant

If any animation still plays, find its `@keyframes` rule and confirm the global override in `tokens.css` (`@media (prefers-reduced-motion: reduce) { ... animation-duration: 0.001ms }`) is applied. Component-scoped `@keyframes` are not exempt — they ARE caught by the global rule.

- [ ] **Step 14.4: Commit (no changes expected)**

If any fixes were needed, commit them:

```bash
git add -A
git commit -m "fix(a11y): resolve focus and contrast issues"
```

---

## Task 15: Final build + smoke test

**Files:** none

- [ ] **Step 15.1: Production build**

Run: `pnpm build`
Expected: build completes without errors. Bundle size should be ≤ 600KB initial.

- [ ] **Step 15.2: Run all unit tests**

Run: `pnpm test --run`
Expected: All 11 tests pass (4 hero-name + 3 hero-storage + 4 resonance.signals).

- [ ] **Step 15.3: Final visual smoke test**

Run: `pnpm start`
Open all three routes one more time. Click through the full user journey:
1. Land on home → click "Enter the forge".
2. Fill out a hero (try "Aragorn" first to see async error, then "Lyra").
3. Distribute stats, hit overspend, recover.
4. Choose a backstory origin without writing biography → verify generated prologue appears in character sheet.
5. Write biography → verify it overrides the prologue.
6. Submit → verify alert.
7. Refresh → verify hero is restored.
8. Use crumb-nav to go back home → click "Cast the spell".
9. Click "Cast resonance" several times → verify orbs and log update.
10. Toggle auto-pulse → verify it pauses/resumes.

- [ ] **Step 15.4: Final commit (if any cleanup needed)**

```bash
git add -A
git commit -m "chore: final polish for The Signals Codex demo"
```

---

## Self-Review Checklist

**Spec coverage (vs `task.md`):**

- [x] Создание форм → Task 11 (`form()`)
- [x] Группировка / вложенные формы → Task 11 (`field.stats`, `field.backstory.{origin,biography}`)
- [x] Валидация → Task 11 (`required`, `minLength`, `maxLength`, `validate`)
- [x] Асинхронная валидация → Task 11 (`validateAsync` + `HeroNameService` from Task 6)
- [x] Кастомные контролы → Tasks 8 (RacePicker) + 9 (StatSlider)
- [x] Демо сигналов: initial signal + 2 computed (вторая зависит от первой) → Task 12 (`seed`, `harmonicOf`, `echoOf`)
- [x] 3 окружности с радиусом = значение сигнала, плавная анимация → Task 13 (`[attr.r]` + `transition: r 800ms`)
- [x] effect для эффекта при изменении сигнала → Task 13 (effect → ripple-burst + log)
- [x] Конфетти/визуальный эффект без библиотеки → Task 13 (CSS ripple bursts; user-approved replacement for confetti)
- [x] Каждый блок отдельный роут → Task 0 (3 lazy routes)

**Placeholder scan:** All steps contain real code or real commands. No "TBD", no "implement appropriate X".

**Type consistency:**
- `Hero`, `HeroStats`, `HeroBackstory` defined once in `hero.model.ts` (Task 5), used by Tasks 7, 10, 11.
- `FormValueControl<Race>` (Task 8) and `FormValueControl<number>` (Task 9) match the model field types.
- `randomSeed`, `harmonicOf`, `echoOf` exported from `resonance.signals.ts` (Task 12), imported in Task 13.
- `HeroNameService.checkAvailability` returns `Promise<NameAvailability>` — used identically in Tasks 6 and 11.

**One known caveat:**
- Task 13 step 13.4 contains a workaround for re-mounting the ripple `<g>` on every cast (using `@if (rippleKey() > 0)` and `queueMicrotask`). This is the trickiest part of the plan — if subagent struggles, alternative is to manipulate DOM directly via `effect()` and `viewChild` to add/remove a class. Plan reviewer should verify which works in practice during execution.
