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
