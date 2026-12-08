import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { Entrenament } from '../../models/entrenament.model';

@Component({
  imports: [DecimalPipe],
  selector: 'app-estadistiques-cataleg',
  styleUrl: './estadistiques-cataleg.component.scss',
  templateUrl: './estadistiques-cataleg.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush, 
})
export class EstadistiquesCatalegComponent {
  @Input({ required: true }) entrenaments: Entrenament[] = [];

  get duradaMitjana(): number {
    if (this.entrenaments.length === 0) return 0;
    return this.entrenaments.reduce((suma, e) => suma + e.durada, 0) / this.entrenaments.length;
  }

  get perCategoria(): { categoria: string; total: number }[] {
    const recompte = new Map<string, number>();
    for (const entrenament of this.entrenaments) {
      recompte.set(entrenament.categoria, (recompte.get(entrenament.categoria) ?? 0) + 1);
    }
    return [...recompte].map(([categoria, total]) => ({ categoria, total }));
  }

  get perNivell(): { nivell: string; total: number }[] {
    const recompte = new Map<string, number>();
    for (const entrenament of this.entrenaments) {
      recompte.set(entrenament.nivell, (recompte.get(entrenament.nivell) ?? 0) + 1);
    }
    return [...recompte].map(([nivell, total]) => ({ nivell, total }));
  }
}
