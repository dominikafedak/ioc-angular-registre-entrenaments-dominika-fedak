import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { DatePipe } from '@angular/common';

import { Entrenament } from '../../models/entrenament.model';
import { EtiquetaCategoria } from '../etiqueta-categoria/etiqueta-categoria.component';

@Component({
  imports: [EtiquetaCategoria, ScrollingModule, DatePipe],
  selector: 'app-llista-entrenaments',
  styleUrl: './llista-entrenaments.component.scss',
  templateUrl: './llista-entrenaments.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LlistaEntrenaments {
  @Input({ required: true }) entrenaments: Entrenament[] = [];
  // @Input() elementSeleccionatId?: string;
  @Output() selecciona = new EventEmitter<Entrenament>();

  // Alçada fixa de cada fila
  readonly alcadaFila = 200;

  trackById(_index: number, entrenament: Entrenament): string {
    return entrenament.id;
  }

  propagaSeleccio(entrenament: Entrenament): void {
    this.selecciona.emit(entrenament);
  }
}
