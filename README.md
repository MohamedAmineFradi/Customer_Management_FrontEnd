# Customer Management - Frontend (Projet de stage été 2023)

Ce dépôt contient le frontend Angular développé durant le stage d'été 2023 pour le projet "Customer Management".

Backend : https://github.com/MohamedAmineFradi/Customer_Management_Backend

## Aperçu

Application Angular simple pour gérer des clients : ajout, modification, suppression et recherche. L'app consomme une API REST fournise dans le dépôt backend ci-dessus.

Technologies principales
- Angular (v14.x)
- TypeScript

## Prérequis

- Node.js et npm installés (Node 16+ recommandé pour Angular 14)
- Angular CLI (optionnel, l'app fournit des scripts npm)


## Installation

1. Cloner le dépôt :

```bash
git clone https://github.com/FradiMohamedAmine/Projet_stage_2023_frontend_Angular.git
cd projet2023
```

2. Installer les dépendances :

```bash
npm install
```

## Configuration de l'API

L'application utilise des endpoints définis dans `src/assets/apis.json` (ex : `http://localhost:6060/customersList`).

`src/assets/apis.json` :

```json
[
  { "num": 1, "url": "http://localhost:6060/addCustomer" },
  { "num": 2, "url": "http://localhost:6060/searchcustomers" },
  { "num": 3, "url": "http://localhost:6060/customersList" }
]
```


## Scripts utiles

- Démarrer en développement (serveur dev avec rechargement) :

```bash
npm start
# ou
ng serve
```

- Construire pour la production :

```bash
npm run build -- --configuration production
```



## Structure du projet (points clés)

- `src/app/` : code source Angular (composants, routing, module principal)
- `src/customers/` : pages et composants liés à la gestion des clients
- `src/assets/apis.json` : configuration des URLs de l'API
- `src/main.ts`, `index.html` : point d'entrée
- `package.json` : scripts et dépendances



## Contribution

Ce dépôt est le travail de stage. Pour suggestions ou corrections :

- Ouvrez une issue ou un pull request sur ce dépôt.

## Liens utiles

- Backend (API) : https://github.com/MohamedAmineFradi/Customer_Management_Backend
- Angular CLI : https://angular.io/cli

