import { Component, EventEmitter, Output, inject, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { CriterisCerca, EntrenamentService } from '../../services/entrenament.service';
import { termeAmbResultatsValidator } from '../../validadors/terme-amb-resultats.validator';
import { Categoria, Nivell, CercaDesada } from '../../models/entrenament.model';
import { HistorialCerquesService } from '../../services/historial-cerques.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulari-cerca',
  styleUrl: './formulari-cerca.component.scss',
  templateUrl: './formulari-cerca.component.html',
})
export class FormulariCercaComponent {
  private readonly entrenamentService = inject(EntrenamentService);
  readonly historial = inject(HistorialCerquesService);

  @Output() cercaEnviada = new EventEmitter<CriterisCerca>();

  readonly categories: Categoria[] = ['Push', 'Pull', 'Legs', 'Core', 'Skills'];
  readonly nivells: Nivell[] = ['Principiant', 'Intermedi', 'Avançat'];

  readonly formulari = new FormGroup({
    terme: new FormControl('', {
      nonNullable: true,
      validators: [Validators.minLength(3)],
      asyncValidators: [termeAmbResultatsValidator(this.entrenamentService)],
    }),
    categoria: new FormControl<'Totes' | Categoria>('Totes', { nonNullable: true }),
    nivell: new FormControl<'Tots' | Nivell>('Tots', { nonNullable: true }),
  });

  @Input() set valorsInicials(criteris: CriterisCerca | undefined) {
    if (criteris) {
      this.formulari.patchValue(criteris, { emitEvent: false });
    }
  }

  enviar(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }
    const criteris = this.formulari.getRawValue();
    this.historial.desar(criteris.terme, criteris.categoria, criteris.nivell);
    this.emetre();
  }

  recuperar(cerca: CercaDesada): void {
    this.formulari.patchValue({
      terme: cerca.terme,
      categoria: cerca.categoria,
      nivell: cerca.nivell,
    });
    this.enviar();
  }

  netejar(): void {
    this.formulari.reset();
    this.emetre();
  }

  private emetre(): void {
    this.cercaEnviada.emit(this.formulari.getRawValue());
  }

  get terme(): FormControl<string> {
    return this.formulari.controls.terme;
  }

  get mostrarErrors(): boolean {
    return this.terme.invalid && (this.terme.dirty || this.terme.touched);
  }

  get missatgeError(): string {
    if (this.terme.hasError('minlength')) {
      return 'Escriviu 3 caràcters com a mínim.';
    }
    if (this.terme.hasError('senseResultats')) {
      return 'Cap entrenament coincideix amb aquest terme.';
    }
    return '';
  }
}
