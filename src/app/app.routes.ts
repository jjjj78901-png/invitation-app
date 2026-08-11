import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'intro', pathMatch: 'full' },
  { path: 'intro', loadComponent: () => import('./features/intro/intro').then(m => m.Intro) },
  { path: 'proposal', loadComponent: () => import('./features/proposal/proposal').then(m => m.Proposal) },
  { path: 'celebration', loadComponent: () => import('./features/celebration/celebration').then(m => m.Celebration) },
  { path: 'planning', loadComponent: () => import('./features/planning/planning').then(m => m.Planning) },
  { path: 'summary', loadComponent: () => import('./features/summary/summary').then(m => m.Summary) },
  { path: '**', redirectTo: 'intro' }
];
