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
