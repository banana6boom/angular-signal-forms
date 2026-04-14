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
