# Configuració de serveis

## API Mock (desenvolupament)

### Arrencar el servidor

```bash
npm run api
```

### Endpoints disponibles

- `GET /entrenaments` - Retorna tots els elements
- `POST /entrenaments` - Permet crear un nou entrenament

### Configuració

- **Port:** 4301
- **Fitxer de dades:** `tools/api/entrenaments.json`

El filtre de text es pot aplicar al servei Angular després d'adaptar les dades. Així no depeneu d'un paràmetre de cerca específic del servidor.

## EntrenamentService

### Responsabilitats

- Consultar els entrenaments de l'API amb GET.
- Crear nous entrenaments amb POST.
- Transformar les dades mitjançant els adaptadors.
- Gestionar els estats inicial, carregant, exit i error amb un signal.

### Mètodes principals

- `carregarTot()`: carrega tots els entrenaments
- `cercar()`: busca entrenaments segons el terme, categoria i nivell
- `reintentar()`: reintenta la última consulta
- `crearEntrenament()`: crea un entrenament amb POST i actualitza el llistat
- `xomptarResultats()`: compta els entrenaments que coincideixen amb un terme

### Gestió d'errors

Amb `catchError()` i `gestionarError()` es mostren diferents missatges segons l'error HTTP.

- Error 0: no es pot connectar amb l'API.
- Error 404: recurs no trobat.
- Error 500: error intern del servidor.
- Altres: error inesperat

## HistorialCerquesService

### Responsabilitats

- Guarda les últimes 8 cerques recents al localStorage
- Permet recuperar aquestes últimes cerques i netejar l'historial.

### Mètodes principals

- `desar()`: Guarda una cerca amb el text, categoria i nivell
- `netejar()`: Elimina totes les cerques guardades
- `llegir()`: Recupera les cerques desades
- `escriure()`: Guarda l'historial actualitzat a localStorage

## Canviar a API real

Per utilitzar una API real, modifiqueu `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://api.exemple.com',
  apiKey: 'LA_VOSTRA_CLAU_API' // Si cal autenticació
};
```