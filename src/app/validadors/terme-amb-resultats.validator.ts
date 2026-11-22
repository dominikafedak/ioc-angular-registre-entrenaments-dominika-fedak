import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, catchError, map, of, switchMap, timer } from 'rxjs';
import { EntrenamentService } from '../services/entrenament.service';

export function termeAmbResultatsValidator(
  entrenamentService: EntrenamentService,
): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const TERME = (control.value ?? '').toString().trim();

    // Si té menys de 3 caràcters, no consulta l'API
    if (TERME.length < 3) {
      return of(null);
    }

    return timer(400).pipe(
      switchMap(() => entrenamentService.comptarResultats(TERME)),
      map((total) => (total > 0 ? null : { senseResultats: true })),
      catchError(() => of(null)), // si l'API falla, no bloquegem el formulari
    );
  };
}
