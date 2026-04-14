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
