import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormulariNouEntrenamentComponent } from '../../../components/formulari-nou-entrenament/formulari-nou-entrenament.component';
import { AuthService } from '../../../services/auth.service';

@Component({
  imports: [FormulariNouEntrenamentComponent, RouterLink],
  selector: 'app-admin-page',
  styleUrl: './admin-page.component.scss',
  templateUrl: './admin-page.component.html',
})
export class AdminPageComponent {
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  // Després de crear un entrenament, navegació programàtica al catàleg
  vesAlCataleg(): void {
    this.router.navigate(['/cataleg']);
  }
}
