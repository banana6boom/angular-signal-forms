import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecoRule } from '../../ui/deco-rule.component';
import {
  CLASS_LABELS, RACE_LABELS, RACE_LORE, ORIGIN_ACTIONS, STAT_KEYS, STAT_LABELS,
  totalStat, type Hero, type HeroStats,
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
        @for (key of statKeys; track key) {
          <div class="row">
            <span>{{ statShort(key) }}</span>
            <div class="bar"><div class="fill" [style.width.%]="statPercent(key)"></div></div>
            <span class="v">{{ statTotal(key) }}</span>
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
    .sheet {
      position: sticky;
      top: 3rem;
      border: var(--rule);
      background: linear-gradient(180deg,
        color-mix(in oklab, var(--ink-deep) 85%, transparent),
        color-mix(in oklab, var(--ink-void) 70%, transparent));
      padding: 2rem;
    }
    .crest { width: 84px; height: 84px; margin: 0 auto 1rem; display: block; }
    .hero-name {
      text-align: center;
      font-family: var(--font-display);
      font-size: 2.4rem;
      line-height: 1.05;
      margin-bottom: 0.25rem;
      color: var(--parchment);
    }
    .hero-class {
      text-align: center;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 1.5rem;
    }
    .stats-mini { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
    .stats-mini .row {
      display: grid;
      grid-template-columns: 90px 1fr auto;
      align-items: center;
      gap: 0.75rem;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--parchment-dim);
    }
    .stats-mini .bar {
      height: 4px;
      background: color-mix(in oklab, var(--ink-void) 80%, transparent);
      position: relative;
    }
    .stats-mini .bar .fill {
      position: absolute; inset: 0;
      background: linear-gradient(90deg, var(--ember), var(--gold));
      transition: width 0.4s ease;
    }
    .stats-mini .v { color: var(--parchment); font-weight: 500; }
    .backstory-snip {
      font-family: var(--font-body);
      font-size: 0.92rem;
      line-height: 1.65;
      color: var(--parchment);
      font-weight: 300;
      border-left: 2px solid var(--gold);
      padding-left: 1rem;
      margin: 0;
    }
    .backstory-snip::before { content: '"'; color: var(--gold); font-family: var(--font-display); font-size: 1.2em; margin-right: 0.1em; }
    .backstory-snip::after  { content: '"'; color: var(--gold); font-family: var(--font-display); font-size: 1.2em; margin-left: 0.1em; }
    .sheet-foot {
      margin-top: 1.5rem;
      display: flex;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--parchment-dim);
    }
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

  protected statTotal(key: keyof HeroStats): number {
    return totalStat(this.hero().stats[key], this.hero().race, key);
  }

  protected statPercent(key: keyof HeroStats): number {
    return Math.min(100, (this.statTotal(key) * 100) / 18);
  }

  protected statShort(key: keyof HeroStats): string {
    return STAT_LABELS[key].slice(0, 3).toUpperCase();
  }
}
