# IocAngularRegistreEntrenamentsDominikaFedak

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

# EntrenaLog

## Autora

Dominika Fedak

## Descripció

EntrenaLog és una aplicació de consulta i seguiment d'entrenaments de cal·listènia, organitzats per categoria i nivell de dificultat.
L'aplicació permet consultar entrenaments disponibles, filtrar per nom, descripció, categoría o nivell, i afegir nous entrenaments.

## Versions utilitzades

- Node.js 24.15.0
- npm 11.12.1
- Angular CLI 22.2.1
- Angular 22
- Angular CDK 22
- Git 2.56.0.windows.1

## Com crear i executar el projecte

Per executar el projecte en mode desenvolupament, utilitzar la següent comanda:

```bash
ng serve
```

L'aplicació es pot consultar a:
http://localhost:4200

Per iniciar l'API amb json-server, utilitzar la següent comanda:

```bash
npm run api
```

L'API es pot consultar a:
http://localhost:4301/entrenaments

## Estat de l'EAC1

Finalitzada. 
Entorn de desenvolupament configurat, Git configurat i layout bàsic personalitzat.

## Estat de l'EAC2

En la branca creada amb anterioritat, ra2-components, s'han creat els següents components:

- Etiqueta categoria: mostra la categoria del entrenament i si està destacat.
- Targeta entrenament: mostra la informació del entrenament.
- Llista entrenaments: mostra la llista dels entrenaments disponibles.
- Filtres entrenaments: permet filtrar els entrenaments per nom o descripció, categoria i nivell de dificultat.

També s'han incorporat millores d'accessibilitat, un disseny responsive adaptable a diferents mides de pantalla i validacions bàsiques al formulari de filtres.

## Estat de l'EAC3

En la branca creada amb anterioritat, ra3-serveis, s'han creat els següents components:

- Formulari cerca: formulari que cerca per text, categoria i nivell, amb validacions
- Formulari nou entrenament: formulari que permet afegir un nou entrenament

En la mateixa branca, s'han creat els següents serveis:

- EntrenamentService: permet consultar i crear entrenaments mitjançant peticions HTTP, gestiona els estats de càrrega i error,
- HistorialCerquesService: permet guardar cerques recents al localStorage, evita duplicacions i pot netejar l'historial.

A part, s'ha incorporat el següent:

- S'han substituit les dades mock per un API amb json-server que conté els entrenaments.
- Actualització del model d'entrenament amb nous models per l'API i adaptadors per la transformació de les dades de l'API al model intern.
- Directori 'docs' que conté documentació dels models, serveis i formularis.

## Estat de l'EAC4

En la branca creada amb anterioritat, ra4-navegacio, s'han creat els següents components:

- CatalegPageComponent: pàgina que mostra el catàleg i permet cercar i filtrar els entrenaments
- DetallPageComponent: pàgina que mostra la informació i els detalls d'un entrenament
- LoginPageComponent: pàgina que permet iniciar sessió
- AdminPageComponent: pàgina d'administració que permet afegir nous entrenaments
- EstadistiquesPageComponent: pàgina que mostra les estadístiques dels entrenaments
- EstadistiquesCatalegComponent: component que mostra el número d'entrenaments, la durada mitjana i el recompte per categoria i nivell

En la mateixa branca, s'ha creat el següent servei:

- AuthService: permet iniciar i tancar sessió i guardar l'estat de l'usuari al localStorage (de manera simulada).

### Autenticació simulada

La ruta /admin/nou està protegida amb authGuard.

Les credencials de prova són:
- Usuari: qualsevol nom amb un mínim de 3 caràcters
- Contrasenya: ioc2026

A part, s'ha incorporat el següent:

- Navegació entre les diferents pàgines amb rutes amb paràmetres i queryParams
- Fil d'Ariadna i indicació de la ruta activa en el moment
- Autenticació simulada i protecció de la ruta amb authGuard
- Lazy loading amb loadComponent i loadChildren
- Virtualització de la llista d'entrenaments amb Angular CDK
- Afegit navegacio.md al directori 'docs', que conté el mapa de carpetes del projecte

## Enllaç del repositori

https://github.com/dominikafedak/ioc-angular-registre-entrenaments-dominika-fedak