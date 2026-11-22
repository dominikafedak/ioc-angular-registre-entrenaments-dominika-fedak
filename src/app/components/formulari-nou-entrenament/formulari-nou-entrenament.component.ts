import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { EntrenamentService } from '../../services/entrenament.service';
import { Categoria, Nivell } from '../../models/entrenament.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulari-nou-entrenament',
  styleUrl: './formulari-nou-entrenament.component.scss',
  templateUrl: './formulari-nou-entrenament.component.html',
})
export class FormulariNouEntrenamentComponent {
  private readonly entrenamentService = inject(EntrenamentService);

  readonly categories: Categoria[] = ['Push', 'Pull', 'Legs', 'Core', 'Skills'];
  readonly nivells: Nivell[] = ['Principiant', 'Intermedi', 'Avançat'];

  readonly formulari = new FormGroup({
    nom: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    descripcio: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
    categoria: new FormControl<Categoria>('Push', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    nivell: new FormControl<Nivell>('Principiant', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    // data: new FormControl('', {
    //   nonNullable: true,
    //   validators: [Validators.required],
    // }),
    durada: new FormControl(30, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  readonly enviant = signal(false);
  readonly missatge = signal<string | null>(null);
  readonly error = signal<string | null>(null);

  crear(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    this.enviant.set(true);
    this.missatge.set(null);
    this.error.set(null);

    this.entrenamentService.crearEntrenament({
        ...this.formulari.getRawValue(),
        data: new Date(),
      })
      .subscribe({
        next: (entrenament) => {
          this.missatge.set(
            `S'ha creat "${entrenament.nom}" amb l'identificador ${entrenament.id}.`);
          this.formulari.reset();
          this.enviant.set(false);
        },
        error: () => {
          this.error.set("No s'ha pogut crear l'entrenament. Comproveu que l'API està activa.");
          this.enviant.set(false);
        },
      });
  }

  teError(control: 'nom' | 'descripcio' | 'durada'): boolean {
    const c = this.formulari.controls[control];
    return c.invalid && (c.dirty || c.touched);
  }
}
