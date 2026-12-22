# Passion Lecture – Backend (API REST)

API REST AdonisJS de **Passion Lecture**, un site pour partager sa passion pour la lecture : catalogue d'ouvrages par catégorie, ajout, modification et suppression de ses ouvrages, appréciations (note de 0 à 5) et commentaires.

Le frontend Vue.js qui consomme cette API se trouve dans le dépôt `P_Web_295-Passion-Lecture-Frontend`.

## Technologies

- AdonisJS 7 (TypeScript), Lucid ORM, VineJS
- MySQL 8.4 et phpMyAdmin (Docker Compose)
- Authentification par jetons OAT, rôles avec Bouncer
- Documentation Swagger (adonis-autoswagger)
- Tests de l'API avec Bruno

## Prérequis

- Node.js 24 ou plus récent et npm
- Docker Desktop
- Bruno (pour les tests de l'API)

## Installation

```bash
npm install
cp .env.example .env          # Windows : copy .env.example .env
node ace generate:key         # remplit APP_KEY
```

Dans `.env`, remplir `DB_PASSWORD` et `DB_ROOT_PASSWORD` (par exemple avec `openssl rand -hex 16`). Docker Compose lit ces valeurs pour créer la base.

```bash
docker compose up -d          # MySQL (port 6034) et phpMyAdmin (http://localhost:8082)
node ace migration:fresh --seed
npm run dev
```

- API : `http://localhost:3333/api/v1`
- Documentation Swagger : `http://localhost:3333/docs`

**Attention :** `node ace migration:fresh --seed` supprime et recrée toutes les tables.

## Comptes de démonstration

Créés par les seeders (uniquement en développement et en test) :

| Rôle | Email | Mot de passe |
|---|---|---|
| Administrateur | `admin@passion-lecture.ch` | `admin12345` |
| Utilisateur | `mona@passion-lecture.ch` | `password123` |
| Utilisateur | `paul@passion-lecture.ch` | `password123` |

## Rôles

| Action | Visiteur | Utilisateur | Admin |
|---|---|---|---|
| Liste des livres, catégories, auteurs | ✓ | ✓ | ✓ |
| Détail d'un livre, commentaires, profils | | ✓ | ✓ |
| Ajouter un livre, un commentaire | | ✓ | ✓ |
| Modifier / supprimer un livre | | ceux qu'il a postés | tous |
| Modifier / supprimer un commentaire | | les siens | tous |
| Gérer les catégories | | | ✓ |
| Supprimer un compte | | le sien | tous |

Les règles sont dans `app/policies` (Bouncer). L'inscription crée toujours un compte avec le rôle `user`.

## API REST

Toutes les routes sont préfixées par `/api/v1`. 🔒 = token obligatoire (`Authorization: Bearer <token>`).

### Authentification

| Méthode | Route | Description |
|---|---|---|
| `POST` | `/auth/signup` | Créer un compte, renvoie un token |
| `POST` | `/auth/login` | Se connecter, renvoie un token |
| `GET` 🔒 | `/account/profile` | Utilisateur connecté |
| `POST` 🔒 | `/account/logout` | Supprimer le token |

### Livres

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/books` | Liste paginée |
| `GET` 🔒 | `/books/:id` | Détail avec catégorie, auteur, utilisateur et commentaires |
| `POST` 🔒 | `/books` | Ajouter un livre |
| `PUT` / `PATCH` 🔒 | `/books/:id` | Modifier (propriétaire ou admin) |
| `DELETE` 🔒 | `/books/:id` | Supprimer (propriétaire ou admin) |
| `GET` | `/authors/:author_id/books` | Livres d'un auteur |

Paramètres de `GET /books` : `page`, `limit` (max 100), `sort` (`title`, `year`, `created_at`), `order` (`asc`, `desc`), `categoryId`, `authorId`, `userId`, `search` (titre et éditeur).

Exemples : les 5 derniers livres `GET /books?sort=created_at&order=desc&limit=5`, les livres d'un utilisateur `GET /books?userId=2`.

Corps de `POST /books` :

```json
{
  "title": "Le Petit Prince",
  "categoryId": 1,
  "numberOfPage": 96,
  "editor": "Gallimard",
  "year": 1943,
  "description": "Un aviateur rencontre un petit prince venu d'une autre planète.",
  "urlImage": "https://exemple.ch/couverture.jpg",
  "urlPdf": "/extraits/extrait.pdf",
  "authorFirstname": "Antoine",
  "authorLastname": "de Saint-Exupéry"
}
```

L'auteur est retrouvé par son prénom et son nom, ou créé s'il n'existe pas. L'extrait est un lien relatif ou une URL qui se termine par `.pdf`.

### Commentaires 🔒

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/books/:book_id/comments` | Commentaires d'un livre |
| `POST` | `/books/:book_id/comments` | `{ "rating": 5, "content": "..." }` (note entière de 0 à 5) |
| `GET` | `/books/:book_id/comments/:id` | Un commentaire |
| `PUT` / `PATCH` | `/books/:book_id/comments/:id` | Modifier (auteur ou admin) |
| `DELETE` | `/books/:book_id/comments/:id` | Supprimer (auteur ou admin) |

### Catégories

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/categories` | Liste (`?search=`) |
| `GET` | `/categories/:id` | Une catégorie |
| `POST` / `PUT` / `DELETE` 🔒 | `/categories[/:id]` | Gestion (admin) |

### Auteurs

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/authors` | Liste (`?search=`) |
| `GET` | `/authors/:id` | Un auteur |

### Utilisateurs 🔒

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/users` | Liste paginée (`page`, `limit`, `search`) |
| `GET` | `/users/:id` | Pseudo, date d'entrée, nombre d'ouvrages et de commentaires, ses ouvrages |
| `DELETE` | `/users/:id` | Supprimer son compte (admin : tous) |

L'email et le mot de passe ne sont jamais renvoyés par ces routes.

### Codes HTTP

| Code | Cas |
|---|---|
| 200 / 201 / 204 | Lecture ou modification / création / suppression réussie |
| 400 | Email ou mot de passe incorrect |
| 401 | Token absent, invalide ou expiré |
| 403 | Pas le droit (pas propriétaire, pas admin) |
| 404 | Ressource introuvable |
| 422 | Données invalides (détail par champ dans `errors`) |

## Base de données

| Table | Contenu |
|---|---|
| `users` | Pseudo, email, mot de passe haché, rôle, date d'entrée |
| `auth_access_tokens` | Jetons OAT |
| `categories` | Catégories (nom unique) |
| `authors` | Écrivains |
| `books` | Ouvrages (`category_id`, `author_id`, `user_id` = celui qui a posté le livre) |
| `comments` | Appréciation (0 à 5) et commentaire (`book_id`, `user_id`) |

## Tests avec Bruno

Ouvrir le dossier `api-test` dans Bruno et choisir l'environnement **localhost**.

1. Lancer `node ace migration:fresh --seed` (les ids des requêtes correspondent à ces données).
2. Exécuter `AUTH > Login`, `Login user 2` et `Login admin`, puis copier chaque `data.token` dans les variables `token`, `token2` et `tokenAdmin` de l'environnement.
3. Exécuter les dossiers `BOOKS`, `COMMENTS`, `CATEGORIES`, `AUTHORS` et `USERS`.

Chaque dossier teste les cas normaux et les erreurs (401, 403, 404, 422).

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
