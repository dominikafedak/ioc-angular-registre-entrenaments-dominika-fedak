import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'nou',
    loadComponent: () =>
      import('./admin-page/admin-page.component').then((m) => m.AdminPageComponent),
    data: { breadcrumb: 'Nou entrenament' },
  },
  { path: '', redirectTo: 'nou', pathMatch: 'full' },
];
