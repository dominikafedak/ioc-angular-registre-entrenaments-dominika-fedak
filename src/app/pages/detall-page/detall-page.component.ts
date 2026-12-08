import { Component, inject } from '@angular/core';
import { DatePipe  } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { Entrenament } from '../../models/entrenament.model';
import { EntrenamentService } from '../../services/entrenament.service';

type Pestanya = 'descripcio' | 'detalls';
interface EstatDetall {
  carregant: boolean;
  entrenament?: Entrenament;
  error?: string;
}
@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-detall-page',
  styleUrl: './detall-page.component.scss',
  templateUrl: './detall-page.component.html',
})
export class DetallPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly entrenamentService = inject(EntrenamentService);

  // Pestanya activa llegida de la URL ?tab=, per defecye descripció
  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(
      map((params): Pestanya => (params.get('tab') === 'detalls' ? 'detalls' : 'descripcio')),
    ),
    { initialValue: 'descripcio' as Pestanya },
  );

  //Entrenament carregat a partir del id, cada canvi torna a consultar l'API
  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) =>
        this.entrenamentService.obtenirPerId(id).pipe(
          map((entrenament): EstatDetall => ({ carregant: false, entrenament })),
          catchError(() =>
            of<EstatDetall>({
              carregant: false,
              error: "No s'ha trobat cap entrenament amb aquest identificador.",
            }),
          ),
          startWith<EstatDetall>({ carregant: true }),
        ),
      ),
    ),
    { initialValue: { carregant: true } as EstatDetall },
  );

  // Canvia la pestanya sense perdre l'id
  canviaPestanya(tab: Pestanya): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  tornaAlCataleg(): void {
    this.router.navigate(['/cataleg']);
  }
}
