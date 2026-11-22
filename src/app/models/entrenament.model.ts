export type Nivell = 'Principiant' | 'Intermedi' | 'Avançat';
export type Categoria = 'Push' | 'Pull' | 'Legs' | 'Core' | 'Skills';
export type EstatServei = 'inicial' | 'carregant' | 'exit' | 'error';

export interface Entrenament {
  id: string;
  nom: string;
  descripcio: string;
  nivell: Nivell;
  categoria: Categoria;
  data: Date;
  durada: number; // en minuts
  destacat?: boolean;
}

export interface EntrenamentApi {
  id: string; // utilitzo string perque el navegador el mostra com string i no com number
  nom: string;
  descripcio: string;
  nivell: string; // 'Principiant' | 'Intermedi' | 'Avançat'
  categoria: string; // 'Push' | 'Pull' | 'Legs' | 'Core' | 'Skills'
  data: string;
  durada: number; // en minuts
  esDestacat?: boolean;
}

export interface EstatEntrenaments {
  estat: EstatServei;
  entrenaments: Entrenament[];
  error?: string;
}

export type NouEntrenament = Pick<
  Entrenament,
  'nom' | 'descripcio' | 'nivell' | 'categoria' | 'data' | 'durada'
>;

export interface CercaDesada {
  terme: string;
  categoria: 'Totes' | Categoria;
  nivell: 'Tots' | Nivell;
  data: string; // ISO 8601, moment en què es va fer
}
