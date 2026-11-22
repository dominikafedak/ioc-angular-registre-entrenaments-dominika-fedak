# Formularis i validacions

## Formulari de cerca

El component `FormulariCercaComponent` permet cercar entrenaments per text, categoria i nivell.
S'utilitzen formularis reactius amb `FormGroup` i `FormControl`

## Validacions

- `minLength(3)`: validació síncrona sobre els caràcters del text de cerca.
- `termeAmbResultatsValidator()`: validació asíncrona que consulta l'API per veure si hi ha resultats de la cerca.

## Formulari nou entrenament

El component `FormulariNouEntrenamentComponent` permet afegir entrenaments nous al API mitjançant POST amn `EntrenamentService()`, quan es crea l'entrenament s'actualitza el llistat.