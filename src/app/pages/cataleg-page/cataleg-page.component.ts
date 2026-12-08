import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Entrenament, Categoria, Nivell } from '../../models/entrenament.model';
import { CriterisCerca, EntrenamentService } from '../../services/entrenament.service';
import { LlistaEntrenaments } from '../../components/llista-entrenaments/llista-entrenaments.component';
import { FormulariNouEntrenamentComponent } from '../../components/formulari-nou-entrenament/formulari-nou-entrenament.component';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';

@Component({
  imports: [
    LlistaEntrenaments,
    FormulariNouEntrenamentComponent,
    FormulariCercaComponent,
  ],
  selector: 'app-cataleg-page',
  styleUrl: './cataleg-page.component.scss',
  templateUrl: './cataleg-page.component.html',
})
export class CatalegPageComponent {
  public nomApp = 'EntrenaLog';

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  //variable per poder mostrar el formulari de registre nou entrenament
  mostraFormNouEnt = false;

  // Injectem el servei que consulta de l'API
  readonly entrenamentService = inject(EntrenamentService);
  // Estats obtinguts de l'API
  readonly estat = this.entrenamentService.estat;

  // entrenamentSeleccionat: Entrenament | undefined = undefined;

  // Criteris inicials llegits de la URL
  readonly criterisInicials: CriterisCerca = {
    terme: this.route.snapshot.queryParamMap.get('terme') ?? '',
    categoria: (this.route.snapshot.queryParamMap.get('categoria') ??
      'Totes') as Categoria | 'Totes',
    nivell: (this.route.snapshot.queryParamMap.get('nivell') ?? 'Tots') as Nivell | 'Tots',
  };

  // Carrega els entrenaments en iniciar el component
  ngOnInit(): void {
    this.entrenamentService.cercar(this.criterisInicials);
  }

  // Per veure el detall del entrenament seleccionat
  seleccionaEntrenament(entrenament: Entrenament): void {
    // this.entrenamentSeleccionat = entrenament;
    this.router.navigate(['/entrenaments', entrenament.id], {
      queryParams: { tab: 'descripcio' },
    });
  }

  // tancaDetall(): void {
  //   this.entrenamentSeleccionat = undefined;
  // }

  onCerca(criteris: CriterisCerca): void {
    this.entrenamentService.cercar(criteris);
    // actualitza la URL sense recarregar i els volrs buits s'eliminen
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        terme: criteris.terme || null,
        categoria: criteris.categoria === 'Totes' ? null : criteris.categoria,
        nivell: criteris.nivell === 'Tots' ? null : criteris.nivell,
      },
      queryParamsHandling: 'merge',
    });
  }

  // Reintenta la ultima consulta en cas d'error
  reintentar(): void {
    this.entrenamentService.reintentar();
  }
}
