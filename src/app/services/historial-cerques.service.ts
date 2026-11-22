import { Service, signal } from '@angular/core';
import { Nivell, Categoria, CercaDesada } from '../models/entrenament.model';

@Service()
export class HistorialCerquesService {
  private readonly clauStorage = 'entrenament-historial-cerques';
  private readonly historialSignal = signal<CercaDesada[]>(this.llegir());

  readonly historial = this.historialSignal.asReadonly();

  // desem una cerca vàlida al historial (+ de 3 caràcters, sense cerques repetides)
  desar(terme: string, categoria: 'Totes' | Categoria, nivell: 'Tots' | Nivell): void {
    const termeNormalitzat = terme.trim();
    if (termeNormalitzat.length < 3 && categoria === 'Totes' && nivell === 'Tots') {
      return;
    }

    const novaCerca: CercaDesada = {
      terme: termeNormalitzat,
      categoria,
      nivell,
      data: new Date().toISOString(),
    };

    // consulta l'ultima cerca feta i si és igual a l'anterior no la desa
    const anterior = this.historialSignal()[0];
    if (
      anterior?.terme === novaCerca.terme &&
      anterior.categoria === novaCerca.categoria &&
      anterior.nivell === novaCerca.nivell
    ) {
      return;
    }

    this.historialSignal.update((historial) => [novaCerca, ...historial].slice(0, 8));
    this.escriure();
  }

  // neteja tot l'historial
  netejar(): void {
    this.historialSignal.set([]);
    this.escriure();
  }

  // recupera l'hisotrial guardat
  private llegir(): CercaDesada[] {
    try {
      const dades = localStorage.getItem(this.clauStorage);
      const historial: unknown = dades ? JSON.parse(dades) : [];

      if (!Array.isArray(historial)) {
        return [];
      }

      return historial.filter(
        (cerca): cerca is CercaDesada =>
          typeof cerca?.terme === 'string' &&
          typeof cerca?.categoria === 'string' &&
          typeof cerca?.nivell === 'string' &&
          typeof cerca?.data === 'string',
      );
    } catch {
      return [];
    }
  }

  // guarda l'historial al localStorage
  private escriure(): void {
    try {
      localStorage.setItem(this.clauStorage, JSON.stringify(this.historialSignal()));
    } catch {
      // La cerca continua funcionant encara que falli el localStorage
    }
  }
}
