import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Entrenament } from './models/entrenament.model';
import { CriterisCerca, EntrenamentService } from './services/entrenament.service';
// import { DADES_ENTRENAMENTS } from './mocks/dades.mock';
import { LlistaEntrenaments } from './components/llista-entrenaments/llista-entrenaments.component';
// import {
//   FiltresEntrenaments,
//   FiltresEntrenament,
// } from './components/filtres-entrenaments/filtres-entrenaments.component';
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

  // Injectem el servei que consulta de l'API
  readonly entrenamentService = inject(EntrenamentService);
  // Estats obtinguts de l'API
  readonly estat = this.entrenamentService.estat;

  // entrenaments: Entrenament[] = DADES_ENTRENAMENTS;
  // entrenamentsFiltrats: Entrenament[] = DADES_ENTRENAMENTS;
  entrenamentSeleccionat: Entrenament | undefined = undefined;

  // filtresActuals: FiltresEntrenament = {
  //   text: '',
  //   categoria: 'Totes',
  //   nivell: 'Tots',
  // };

  // Carrega els entrenaments en iniciar el component
  ngOnInit(): void {
    this.entrenamentService.carregarTot();
  }

  // actualitzaFiltres(filtres: FiltresEntrenament): void {
  //   this.filtresActuals = filtres;
  //   const text = filtres.text.trim().toLocaleLowerCase('ca');

  //   this.entrenamentsFiltrats = this.entrenaments.filter((entrenament) => {
  //     const categoriaCoincideix =
  //       filtres.categoria === 'Totes' || entrenament.categoria === filtres.categoria;

  //     const nivellCoincideix = filtres.nivell === 'Tots' || entrenament.nivell === filtres.nivell;

  //     const textCoincideix = text === '' || this.conteText(entrenament, text);

  //     return categoriaCoincideix && nivellCoincideix && textCoincideix;
  //   });

  //   // Si l'entrenament seleccionat queda fora del filtre, tanquem el detall
  //   if (
  //     this.entrenamentSeleccionat &&
  //     !this.entrenamentsFiltrats.includes(this.entrenamentSeleccionat)
  //   ) {
  //     this.entrenamentSeleccionat = undefined;
  //   }
  // }

  seleccionaEntrenament(entrenament: Entrenament): void {
    this.entrenamentSeleccionat = entrenament;
  }

  tancaDetall(): void {
    this.entrenamentSeleccionat = undefined;
  }

  // private conteText(entrenament: Entrenament, text: string): boolean {
  //   const contingut = `${entrenament.nom} ${entrenament.descripcio}`.toLocaleLowerCase('ca');

  //   return contingut.includes(text);
  // }

  onCerca(criteris: CriterisCerca): void {
    this.entrenamentService.cercar(criteris);
  }

  // Reintenta la ultima consulta en cas d'error
  reintentar(): void {
    this.entrenamentService.reintentar();
  }
}
