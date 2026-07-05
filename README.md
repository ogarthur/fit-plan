# Fit Plan

Personal training-plan tracker: weekly calendar, routine reference (A/B/C + home
substitution + daily postural work), a progression guide, weight/measurement/lift
logging with charts, and a rest timer. Angular 21 (standalone, zoneless, signals),
structured with domain/application/infrastructure/presentation layers, deployed on
Firebase Hosting.

Live: https://fit-plan-ogarthur.web.app

## Architecture

- `src/app/domain` — training-plan entities, value objects, pure domain logic
  (compliance/streak calculations), and static plan/routine data. No framework or
  storage dependencies.
- `src/app/application` — `TrainingPlanStore`, a signals-based store that
  orchestrates use cases (toggle a day, log a weight, export/import) against the
  domain model and persists through the repository port.
- `src/app/infrastructure` — adapters implementing domain ports: localStorage
  repository, Chart.js wrapper, theme (DOM) service.
- `src/app/presentation` — routed pages (`/semana`, `/rutina`, `/progresion`,
  `/registro`, `/datos`) and shared UI components.

## Development server

```bash
npm start
```

Then open `http://localhost:4200/`.

## Building

```bash
npm run build
```

Output goes to `dist/fit-plan/browser`.

## Running unit tests

```bash
npm test
```

## Deploying to Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

Firebase project: `fit-plan-ogarthur` (see `.firebaserc`). There is currently no
CI/CD workflow wired up — deploys are manual. To add auto-deploy on push, run
`firebase init hosting:github` (this creates a scoped service-account secret in
the GitHub repo).
