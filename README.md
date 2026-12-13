# Quizmaster19

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.27.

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

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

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

## Comptes de démonstration

| Rôle | Email | Secret |
|---|---|---|
| Professeur (Prof. Yassin) | yassin@uae.ac.ma | mot de passe `prof2026` |
| Étudiant (Mohamed) | mohamed@etu.uae.ac.ma | Apogée `24000001` |
| Étudiant (Ilyas) | ilyas@etu.uae.ac.ma | Apogée `24000002` |

- Domaines d'email acceptés : constante `DOMAINES_PRO` dans `src/app/core/services/auth.service.ts`.
- Tout est stocké dans le `localStorage` : l'authentification, la tentative unique et l'anti-triche
  sont contournables avec les outils du navigateur. Une vraie mise en production demande un serveur.
- Pour remettre à zéro : effacer les données du site dans le navigateur.
