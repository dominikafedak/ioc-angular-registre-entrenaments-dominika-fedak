import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe } from '@angular/common';

import { Entrenament } from './models/entrenament.model';
import { CriterisCerca, EntrenamentService } from './services/entrenament.service';
import { LlistaEntrenaments } from './components/llista-entrenaments/llista-entrenaments.component';
import { FormulariNouEntrenamentComponent } from './components/formulari-nou-entrenament/formulari-nou-entrenament.component';
import { FormulariCercaComponent } from './components/formulari-cerca/formulari-cerca.component';

@Component({
  imports: [RouterOutlet, DatePipe, LlistaEntrenaments, FormulariNouEntrenamentComponent, FormulariCercaComponent],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly title = signal('ioc-angular-registre-entrenaments-dominika-fedak');
  public nomApp = 'EntrenaLog';

  //variable per poder mostrar el formulari de registre nou entrenament
  mostraFormNouEnt = false;

  // Injectem el servei que consulta de l'API
  readonly entrenamentService = inject(EntrenamentService);
  // Estats obtinguts de l'API
  readonly estat = this.entrenamentService.estat;

  entrenamentSeleccionat: Entrenament | undefined = undefined;

  // Carrega els entrenaments en iniciar el component
  ngOnInit(): void {
    this.entrenamentService.carregarTot();
  }

  seleccionaEntrenament(entrenament: Entrenament): void {
    this.entrenamentSeleccionat = entrenament;
  }

  tancaDetall(): void {
    this.entrenamentSeleccionat = undefined;
  }

  onCerca(criteris: CriterisCerca): void {
    this.entrenamentService.cercar(criteris);
  }

  // Reintenta la ultima consulta en cas d'error
  reintentar(): void {
    this.entrenamentService.reintentar();
  }
}
