import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Observable, Subject, catchError, map, of, switchMap, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import {
  adaptarEntrenamentAPI,
  adaptarEntrenamentsAPI,
  prepararEntrenamentApi,
} from '../adaptadors/entrenament.adaptador';
import {
  Categoria,
  Nivell,
  EstatEntrenaments,
  Entrenament,
  EntrenamentApi,
  NouEntrenament,
} from '../models/entrenament.model';

export interface CriterisCerca {
  terme: string;
  categoria: 'Totes' | Categoria;
  nivell: 'Tots' | Nivell;
}

@Service()
export class EntrenamentService {
  // client HHTP per comunicar-se amb lAPI
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/entrenaments`;

  // Flux de criteris per defecte
  private readonly criterisInicials: CriterisCerca = {
    terme: '',
    categoria: 'Totes',
    nivell: 'Tots',
  };
  private readonly criteris$ = new Subject<CriterisCerca>();
  private darrersCriteris = this.criterisInicials;

  // Estat de la consulta, signal de només lectura
  private readonly estatSignal = signal<EstatEntrenaments>({ estat: 'inicial', entrenaments: [] });
  readonly estat = this.estatSignal.asReadonly();

  constructor() {
    this.criteris$
      .pipe(
        tap((criteris) => {
          this.darrersCriteris = criteris;
          this.estatSignal.set({ estat: 'carregant', entrenaments: [] });
        }),
        // switchMap inicia una nova consulta i cancel·la lanterior si encara està activa
        switchMap((criteris) =>
          this.obtenirEntrenaments(criteris).pipe(
            // si funciona desa els entrenaments
            map((entrenaments): EstatEntrenaments => ({ estat: 'exit', entrenaments })),
            // si la petició falla, passa a estat d'error
            catchError((error: HttpErrorResponse) =>
              of<EstatEntrenaments>({
                estat: 'error',
                entrenaments: [],
                error: this.gestionarError(error),
              }),
            ),
          ),
        ),
      )
      .subscribe((estat) => this.estatSignal.set(estat));
  }

  // Carrega tots els entrenaments sense cap filtre (criterisInicials)
  carregarTot(): void {
    this.cercar(this.criterisInicials);
  }

  // Criteris nous
  cercar(criteris: CriterisCerca): void {
    this.criteris$.next({
      terme: criteris.terme.trim(),
      categoria: criteris.categoria,
      nivell: criteris.nivell,
    });
  }

  // Reintenta l'ultima cerca realitzada
  reintentar(): void {
    this.criteris$.next(this.darrersCriteris);
  }

  // Crear un nou entrenament a l'API amb POST
  crearEntrenament(nou: NouEntrenament): Observable<Entrenament> {
    return this.http.post<EntrenamentApi>(this.apiUrl, prepararEntrenamentApi(nou)).pipe(
      map(adaptarEntrenamentAPI),
      tap(() => this.reintentar()),
    );
  }

  // numero de resultats que coincideixen amb un terme
  comptarResultats(terme: string): Observable<number> {
    return this.obtenirEntrenaments({ terme, categoria: 'Totes', nivell: 'Tots' }).pipe(
      map((entrenaments) => entrenaments.length),
    );
  }

  // petició GET aplicant els filtres de cerca
  private obtenirEntrenaments(criteris: CriterisCerca): Observable<Entrenament[]> {
    let params = new HttpParams();
    if (criteris.categoria !== 'Totes') {
      params = params.set('categoria', criteris.categoria);
    }
    if (criteris.nivell !== 'Tots') {
      params = params.set('nivell', criteris.nivell);
    }

    return this.http.get<EntrenamentApi[]>(this.apiUrl, { params }).pipe(
      map(adaptarEntrenamentsAPI),
      map((entrenaments) => this.filtrarPerTerme(entrenaments, criteris.terme)),
    );
  }

  //busca coincidencies al nom o a la descripció de l'entrenament
  private filtrarPerTerme(entrenaments: Entrenament[], terme: string): Entrenament[] {
    const text = terme.trim().toLocaleLowerCase('ca');
    // si hi ha menys de 3 caràcters no aplica el filtre
    if (text.length < 3) {
      return entrenaments;
    }
    return entrenaments.filter((entrenament) =>
      `${entrenament.nom} ${entrenament.descripcio}`.toLocaleLowerCase('ca').includes(text),
    );
  }

  // retorna un missatge segons l'error de HTTP
  private gestionarError(error: HttpErrorResponse): string {
    switch (error.status) {
      case 0:
        return "No es pot connectar amb l'API. Comproveu que npm run api està actiu.";
      case 404:
        return "Recurs no trobat. Verifiqueu la URL de l'API.";
      case 500:
        return 'Error intern del servidor.';
      default:
        return `Error inesperat (${error.status}): ${error.message}`;
    }
  }

  // Obtenir un entrenament per id
  obtenirPerId(id: string): Observable<Entrenament> {
    return this.http.get<EntrenamentApi>(`${this.apiUrl}/${id}`).pipe(map(adaptarEntrenamentAPI));
  }
}
