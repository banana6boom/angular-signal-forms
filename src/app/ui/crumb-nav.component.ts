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
