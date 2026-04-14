import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-deco-rule',
  template: `<div class="deco-rule"><span class="diamond"></span></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecoRule {}
