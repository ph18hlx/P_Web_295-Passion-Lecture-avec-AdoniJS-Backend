# Passion Lecture

Application web de gestion et de consultation d’un catalogue de livres. Le projet est composé d’un frontend Vue.js et d’une API REST développée avec AdonisJS.

## Fonctionnalités

- Consulter le catalogue des livres.
- Consulter les détails d’un livre et ses commentaires.
- Consulter les auteurs et les livres associés.
- Se connecter et accéder aux fonctionnalités réservées aux utilisateurs authentifiés.
- Ajouter des livres à « Mes livres » et les retirer de cette liste.
- Créer, modifier et supprimer ses propres livres.
- Ajouter des commentaires et des notes sur les livres.
- Modifier ou supprimer uniquement ses propres commentaires.

Les livres du catalogue sont consultables par tous. La création, la modification et la suppression de livres, la gestion de « Mes livres » et la publication de commentaires nécessitent une connexion.

## Technologies

### Backend
- AdonisJS
- TypeScript
- Lucid ORM
- VineJS pour la validation des données
- MariaDB
- Docker Compose

### Frontend
- Vue.js
- Vue Router
- Axios
- JavaScript
- Vite

## Organisation du projet

Le dépôt contient deux projets indépendants :

```text
Passion-Lecture/
├── P_WEB_295-Passion-lecture-backend/
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── start/
│   └── package.json
└── P_WEB_295-Passion-lecture-frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── stores/
    │   └── views/
    └── package.json
```

Les noms des dossiers peuvent varier selon la manière dont les archives ZIP ont été extraites. Il faut exécuter les commandes depuis le dossier qui contient effectivement le fichier `package.json`.

## Prérequis

- Node.js et npm
- Docker Desktop (ou Docker Engine avec Docker Compose)
- Un navigateur web

## Installation et démarrage

Ouvrir deux terminaux : un pour le backend et un pour le frontend.

### 1. Backend

Se placer dans le dossier du backend, celui qui contient `package.json` :

```bash
cd P_WEB_295-Passion-lecture-backend
npm install
cp .env.example .env      # puis remplir APP_KEY, DB_PASSWORD et DB_ROOT_PASSWORD
docker compose up -d
node ace migration:fresh --seed
npm run dev
```

L’API est disponible par défaut à l’adresse :

```text
http://localhost:3333
```

**Important :** `node ace migration:fresh --seed` recrée les tables et exécute les seeders. Cette commande efface les données existantes de la base de données. À utiliser lors de la première installation ou lorsque l’on souhaite repartir d’une base réinitialisée.

Docker Desktop doit être démarré avant `docker compose up -d`.

### 2. Frontend

Dans le deuxième terminal, se placer dans le dossier du frontend, celui qui contient `package.json` :

```bash
cd P_WEB_295-Passion-lecture-frontend
npm install
npm run dev
```

Vite affiche l’adresse locale du frontend. Par défaut :

```text
http://localhost:5173
```

Le backend doit rester démarré pendant l’utilisation du frontend.

### Attention à l’extraction des archives

Si le terminal indique que `package.json` est introuvable, il est possible que l’archive ait créé un dossier supplémentaire. Entrer dans le dossier interne avant de lancer `npm install`.

Par exemple :

```bash
cd "P_WEB_295-Passion-lecture-backend - Copie"
```

Faire la même vérification pour le frontend.

## Compte de démonstration

Le seeder crée un compte de test :

| Champ | Valeur |
|---|---|
| Email | `mona@passion-lecture.ch` |
| Mot de passe | `password123` |

Ce compte est disponible après l’exécution de :

```bash
node ace migration:fresh --seed
```

Une route d’inscription existe côté API (`POST /api/v1/auth/signup`), mais le frontend ne contient pas de page d’inscription.

## Configuration du frontend

Le client Axios utilise par défaut l’URL suivante :

```text
http://localhost:3333/api/v1
```

Pour utiliser une autre adresse d’API, créer un fichier `.env` à la racine du frontend et définir :

```env
VITE_API_URL=http://localhost:3333/api/v1
```

Le token d’authentification est ajouté automatiquement aux requêtes API. La session (token et informations de l’utilisateur) est conservée dans le `localStorage`. Si le serveur répond avec une erreur `401` pour une session active, le frontend efface la session et redirige vers la page de connexion.

## API REST

Toutes les routes de l’API sont préfixées par `/api/v1`.

### Authentification

| Méthode | Route | Description |
|---|---|---|
| `POST` | `/api/v1/auth/login` | Connecter un utilisateur |
| `POST` | `/api/v1/auth/signup` | Créer un compte via l’API |

### Livres

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/v1/books` | Lister les livres |
| `GET` | `/api/v1/books/:id` | Consulter un livre |
| `POST` | `/api/v1/books` | Créer un livre (authentification requise) |
| `PUT` / `PATCH` | `/api/v1/books/:id` | Modifier un livre (authentification et propriété requises) |
| `DELETE` | `/api/v1/books/:id` | Supprimer un livre (authentification et propriété requises) |

La liste des livres peut être filtrée par auteur avec le paramètre `author_id` lorsqu’il est fourni.

### Mes livres

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/v1/my-books` | Consulter les livres de l’utilisateur connecté |
| `POST` | `/api/v1/my-books` | Ajouter un livre à « Mes livres » |
| `DELETE` | `/api/v1/my-books/:book_id` | Retirer un livre de « Mes livres » |

Ces routes nécessitent une authentification.

### Auteurs

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/v1/authors` | Lister les auteurs |
| `GET` | `/api/v1/authors/:id` | Consulter un auteur |
| `GET` | `/api/v1/authors/:author_id/books` | Lister les livres d’un auteur |

### Commentaires

Les commentaires sont imbriqués sous les livres.

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/v1/books/:book_id/comments` | Lister les commentaires d’un livre |
| `POST` | `/api/v1/books/:book_id/comments` | Ajouter un commentaire (authentification requise) |
| `GET` | `/api/v1/books/:book_id/comments/:id` | Consulter un commentaire |
| `PUT` / `PATCH` | `/api/v1/books/:book_id/comments/:id` | Modifier son commentaire |
| `DELETE` | `/api/v1/books/:book_id/comments/:id` | Supprimer son commentaire |

Seul l’auteur d’un commentaire peut le modifier ou le supprimer. Une tentative d’accès à un commentaire à travers un livre auquel il n’appartient pas renvoie une erreur `404`; une tentative de modification ou suppression par un autre utilisateur est refusée (`403`).

## Relations et règles de gestion

- Un livre est associé à un auteur.
- Un livre créé par un utilisateur est automatiquement ajouté à ses « Mes livres ».
- Un livre ne peut être modifié que par l’utilisateur qui le possède dans « Mes livres ».
- Un commentaire est associé à un livre et à l’utilisateur qui l’a publié.
- Les notes peuvent aller de 0 à 5. La valeur 0 correspond notamment à « Pas terminé » dans le formulaire.
- Les commentaires peuvent contenir un texte plus long que la limite initiale de 255 caractères.

## Validation et gestion des erreurs

Les données envoyées à l’API sont validées côté serveur. Le frontend affiche les erreurs de validation retournées par l’API et utilise des messages lisibles pour les erreurs courantes (notamment `401`, `403` et `422`).

## Sécurité : pipeline CI/CD

![Security](https://github.com/ph18hlx/P_Web_295-Passion-Lecture-avec-AdoniJS-Backend/actions/workflows/security.yml/badge.svg)
![CodeQL](https://github.com/ph18hlx/P_Web_295-Passion-Lecture-avec-AdoniJS-Backend/actions/workflows/codeql.yml/badge.svg)

À chaque push ou pull request sur `main`, chaque lundi, et à la demande (onglet Actions > Run workflow), GitHub Actions lance :

| Contrôle | Outil | Fichier | Bloque si |
|---|---|---|---|
| Secrets dans tout l'historique git | Gitleaks | `.github/workflows/security.yml` | un secret est trouvé |
| Analyse statique du code (SAST) | Semgrep (`p/default`, `p/typescript`, `p/nodejs`, `p/secrets`) | `.github/workflows/security.yml` | une règle de gravité ERROR |
| Dépendances vulnérables | `npm audit` + Trivy | `.github/workflows/security.yml` | une faille HIGH ou CRITICAL corrigeable |
| SAST approfondi (flux de données) | CodeQL `security-extended` | `.github/workflows/codeql.yml` | (alertes dans Security > Code scanning) |
| Mises à jour des dépendances | Dependabot | `.github/dependabot.yml` | (ouvre des pull requests) |

Les résultats sont visibles dans l'onglet **Security > Code scanning**. Les faux positifs sont fermés dans GitHub avec leur justification (voir le rapport du projet).

Pour que le pipeline bloque vraiment une fusion : Settings > Branches > règle sur `main` > « Require status checks to pass » et cocher les jobs du workflow Security et CodeQL.

## Remarques connues

- Le frontend ne propose pas de page d’inscription, même si la route d’inscription est disponible côté API.
- Le projet frontend contient encore des éléments liés à `json-server` et `db.json`, qui ne sont plus utilisés par le fonctionnement connecté à l’API.
- La commande `npm run typecheck` a signalé dans l’historique du projet deux erreurs préexistantes : des paramètres inutilisés dans des contrôleurs vides et l’option `allowPublicKeyRetrieval` dans `config/database.ts`. Elles ne correspondent pas à une fonctionnalité de l’application.

## Pistes d’amélioration

- Ajouter une page d’inscription dans le frontend.
- Supprimer les fichiers et dépendances `json-server` devenus inutiles.
- Compléter les fonctionnalités de gestion des auteurs si un CRUD complet est nécessaire.
- Ajouter des tests automatisés pour les routes, les validations et les règles de propriété.
