
# QuizMaster

Application web de quiz développée avec Angular 19.

## Équipe

- Ilyas : Architecture, accueil, catalogue, cartes de quiz et QuizService.
- Abderahman : Création des quiz et internationalisation.
- Mohamed : Passage des quiz et chronomètre.
- Omayma : Résultats, historique et classement.

## Technologies

- Angular 19
- TypeScript
- SCSS
- HTML
- Git et GitHub

## Installation

```bash
npm install
```

## Lancer le projet

```bash
ng serve --open
```

Application disponible sur :

http://localhost:4200

## Vérifier le build

```bash
ng build
```

## Structure principale

```text
src/
├── app/
│   ├── core/services/
│   ├── features/
│   ├── shared/
│   ├── app.routes.ts
│   └── app.config.ts
└── assets/
    ├── quiz.json
    └── i18n/
```

## Branches Git

- main : version stable.
- develop : intégration de l'équipe.
- feature/ilyas : développement d'Ilyas.

## Fonctionnalités

- Catalogue de quiz.
- Création de quiz.
- Passage des quiz.
- Résultats et historique.
- Interface multilingue.
