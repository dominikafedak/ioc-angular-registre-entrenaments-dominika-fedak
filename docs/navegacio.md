# Navegació i arquitectura

## Mapa de rutes

| Ruta | Component | Càrrega | Protecció | Paràmetres |
|---|---|---|---|---|
| `/` | Redirecció a `/cataleg` | - | - | - |
| `/cataleg` | CatalegPageComponent | loadComponent | Pública | terme, categoria, nivell |
| `/entrenaments/:id` | DetallPageComponent | loadComponent | Pública | id, tab |
| `/login` | LoginPageComponent | loadComponent | Pública | returnUrl |
| `/admin` | ADMIN_ROUTES | loadChildren | authGuard | - |
| `/admin/nou` | AdminPageComponent | loadComponent | Protegida | - |
| `/estadistiques` | EstadistiquesPageComponent | loadComponent | Pública | - |
| `**` | Redirecció a `/cataleg` | - | - | - |

## Ruta protegida i credencials

- Guard: `src/app/guards/auth.guard.ts`
- Servei: `src/app/services/auth.service.ts`
- Ruta protegida: `/admin/nou`
- Credencials simulades: qualsevol nom de 3+ caràcters, contrasenya `ioc2026`

## Mapa de carpetes

```text
src/app/
├── app.component.ts
├── app.component.html
├── app.component.scss
├── app.component.spec.ts
├── app.config.ts
├── app.routes.ts
├── pages/
│   ├── cataleg-page/
│   ├── detall-page/
│   ├── estadistiques-page/
│   └── login-page/
├── features/
│   └── admin/
│       ├── admin.routes.ts
│       └── admin-page/
├── components/
│   ├── estadistiques-cataleg/
│   ├── etiqueta-categoria/
│   ├── filtres-entrenaments/
│   ├── formulari-cerca/
│   ├── formulari-nou-entrenament/
│   ├── llista-entrenaments/
│   └── targeta-entrenament/
├── services/
│   ├── entrenament.service.ts
│   ├── historial-cerques.service.ts
│   └── auth.service.ts
├── guards/
│   └── auth.guard.ts
├── models/
├── adaptadors/
├── mocks/
└── validadors/
```

## Decisions de rendiment

- Lazy loading amb loadChildren a la secció d'administració.
- Càrrega de pàgines amb loadComponent.
- Preloading amb withPreloading(PreloadAllModules).
- `OnPush` a `LlistaElementsComponent` i `EstadistiquesCatalegComponent`
- Virtualització amb `cdk-virtual-scroll-viewport` (itemSize 200)
- `@defer (on viewport)` per a les estadístiques

## Build

- Comanda: `ng build`
- Mida inicial: 312,63 kB raw / 87,63 kB transfer (data)
- Chunks lazy: cataleg-page, admin-page, detall-page, login-page, estadistiques-cataleg, estadistiques-page, admin-routes.