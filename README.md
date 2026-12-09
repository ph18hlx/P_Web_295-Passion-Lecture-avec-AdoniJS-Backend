# \# 📚 Passion Lecture

# 

# \## Présentation du projet

# 

# \*\*Passion Lecture\*\* est une application web qui permet aux utilisateurs de découvrir un catalogue de livres, de gérer leur bibliothèque personnelle et de partager leurs avis et appréciations sur leurs lectures.

# 

# L'application est développée avec une architecture frontend/backend séparée :

# 

# \- \*\*Frontend :\*\* Vue.js

# \- \*\*Backend :\*\* AdonisJS

# \- \*\*Base de données :\*\* MariaDB

# \- \*\*Communication :\*\* API REST au format JSON

# \- \*\*Authentification :\*\* Token Bearer

# 

# \## Fonctionnalités

# 

# \### Gestion des livres

# \- Consulter le catalogue de livres.

# \- Afficher les détails d'un livre.

# \- Ajouter un nouveau livre.

# \- Modifier un livre existant.

# \- Supprimer un livre.

# \- Consulter les livres d'un auteur.

# 

# \### Gestion de la bibliothèque personnelle

# \- Ajouter un livre à « Mes livres ».

# \- Retirer un livre de « Mes livres ».

# \- Consulter sa bibliothèque personnelle.

# \- Modifier ou supprimer uniquement les livres dont on est propriétaire.

# 

# \### Gestion des commentaires

# \- Consulter les commentaires d'un livre.

# \- Ajouter un commentaire.

# \- Attribuer une note de 0 à 5.

# \- Modifier son propre commentaire.

# \- Supprimer son propre commentaire.

# 

# \### Authentification

# \- Se connecter avec une adresse email et un mot de passe.

# \- Se déconnecter.

# \- Conserver la session lors du rechargement de la page.

# \- Protéger les pages nécessitant une authentification.

# \- Utiliser un token Bearer pour sécuriser les requêtes API.

# 

# \## Technologies utilisées

# 

# | Technologie | Utilisation |

# |---|---|

# | Vue.js | Interface utilisateur |

# | Vue Router | Navigation entre les pages |

# | Axios | Communication avec l'API |

# | AdonisJS | Backend et API REST |

# | TypeScript | Développement du backend |

# | MariaDB | Base de données relationnelle |

# | Lucid ORM | Gestion des modèles et relations |

# | VineJS | Validation des données |

# | Docker | Démarrage de la base de données |

# 

# \## Architecture du projet

# 

# Le projet est séparé en deux applications indépendantes :

# 

# ```text

# P\_WEB\_295-Passion-lecture/

# │

# ├── P\_WEB\_295-Passion-lecture-backend/

# │   ├── app/

# │   │   ├── controllers/

# │   │   ├── models/

# │   │   └── validators/

# │   │

# │   ├── database/

# │   │   ├── factories/

# │   │   ├── migrations/

# │   │   └── seeders/

# │   │

# │   ├── config/

# │   ├── start/

# │   │   └── routes.ts

# │   ├── docker-compose.yml

# │   ├── package.json

# │   └── ...

# │

# └── P\_WEB\_295-Passion-lecture-frontend/

# &#x20;   ├── src/

# &#x20;   │   ├── components/

# &#x20;   │   ├── router/

# &#x20;   │   ├── services/

# &#x20;   │   ├── stores/

# &#x20;   │   └── views/

# &#x20;   │

# &#x20;   ├── package.json

# &#x20;   └── ...

# ```

# 

# \## Installation

# 

# \### Prérequis

# 

# Avant de commencer, il faut installer :

# 

# \- Node.js et npm

# \- Docker Desktop

# \- Git (facultatif)

# 

# \### 1. Installation du backend

# 

# Ouvrir un terminal dans le dossier du backend, c'est-à-dire celui qui contient le fichier `package.json`.

# 

# Installer les dépendances :

# 

# ```bash

# npm install

# ```

# 

# Démarrer la base de données avec Docker :

# 

# ```bash

# docker compose up -d

# ```

# 

# Exécuter les migrations et les seeders :

# 

# ```bash

# node ace migration:fresh --seed

# ```

# 

# Cette commande crée les tables de la base de données et insère les données de test.

# 

# \*\*Attention :\*\* `migration:fresh` supprime les tables existantes avant de les recréer. Les données ajoutées manuellement seront donc perdues.

# 

# Démarrer le serveur backend :

# 

# ```bash

# npm run dev

# ```

# 

# L'API est accessible à l'adresse :

# 

# ```text

# http://localhost:3333/api/v1

# ```

# 

# \### 2. Installation du frontend

# 

# Ouvrir un deuxième terminal dans le dossier du frontend, celui qui contient son propre fichier `package.json`.

# 

# Installer les dépendances :

# 

# ```bash

# npm install

# ```

# 

# Démarrer le serveur frontend :

# 

# ```bash

# npm run dev

# ```

# 

# L'application est accessible à l'adresse :

# 

# ```text

# http://localhost:5173

# ```

# 

# Le backend et le frontend doivent fonctionner simultanément pour que l'application puisse communiquer avec la base de données.

# 

# \## Compte de test

# 

# Un compte de démonstration est automatiquement créé par le seeder.

# 

# | Champ | Valeur |

# |---|---|

# | Email | mona@passion-lecture.ch |

# | Mot de passe | password123 |

# 

# Ce compte est disponible après avoir exécuté :

# 

# ```bash

# node ace migration:fresh --seed

# ```

# 

# \## API REST

# 

# Toutes les routes de l'API sont regroupées sous le préfixe :

# 

# ```text

# /api/v1

# ```

# 

# \### Authentification

# 

# | Méthode | Route | Description |

# |---|---|---|

# | POST | `/auth/signup` | Créer un compte |

# | POST | `/auth/login` | Se connecter |

# | GET | `/account/profile` | Consulter son profil |

# | POST | `/account/logout` | Se déconnecter |

# 

# Les routes du groupe `/account` nécessitent une authentification.

# 

# \### Livres

# 

# | Méthode | Route | Description |

# |---|---|---|

# | GET | `/books` | Récupérer tous les livres |

# | GET | `/books/:id` | Récupérer un livre |

# | POST | `/books` | Ajouter un livre |

# | PUT/PATCH | `/books/:id` | Modifier un livre |

# | DELETE | `/books/:id` | Supprimer un livre |

# 

# La consultation des livres est publique. Les opérations de création, modification et suppression nécessitent une authentification.

# 

# \### Mes livres

# 

# | Méthode | Route | Description |

# |---|---|---|

# | POST | `/books/:id/my-books` | Ajouter un livre à sa bibliothèque |

# | DELETE | `/books/:id/my-books` | Retirer un livre de sa bibliothèque |

# 

# Ces deux routes nécessitent une authentification.

# 

# \### Auteurs

# 

# | Méthode | Route | Description |

# |---|---|---|

# | GET | `/authors` | Récupérer tous les auteurs |

# | GET | `/authors/:id` | Récupérer un auteur |

# | GET | `/authors/:author\_id/books` | Récupérer les livres d'un auteur |

# 

# \### Commentaires (routes imbriquées)

# 

# Les commentaires sont directement liés à un livre.

# 

# | Méthode | Route | Description |

# |---|---|---|

# | GET | `/books/:book\_id/comments` | Récupérer les commentaires d'un livre |

# | POST | `/books/:book\_id/comments` | Ajouter un commentaire |

# | GET | `/books/:book\_id/comments/:id` | Récupérer un commentaire |

# | PUT/PATCH | `/books/:book\_id/comments/:id` | Modifier un commentaire |

# | DELETE | `/books/:book\_id/comments/:id` | Supprimer un commentaire |

# 

# La création, la modification et la suppression des commentaires nécessitent une authentification.

# 

# \## Routes imbriquées

# 

# Le backend utilise les ressources imbriquées d'AdonisJS avec `router.resource()`.

# 

# Exemples :

# 

# ```typescript

# router.resource('books.comments', controllers.Comments)

# router.resource('authors.books', controllers.Books).only(\['index'])

# ```

# 

# Cela permet de représenter les relations entre les ressources :

# 

# \- Un livre possède plusieurs commentaires.

# \- Un auteur peut posséder plusieurs livres.

# 

# Les URLs reflètent directement ces relations :

# 

# ```text

# /books/:book\_id/comments

# /authors/:author\_id/books

# ```

# 

# \## Base de données et relations

# 

# Les principales relations entre les tables sont :

# 

# \- Un auteur peut avoir plusieurs livres.

# \- Un livre appartient à un auteur.

# \- Un utilisateur peut posséder plusieurs livres dans « Mes livres ».

# \- Un livre peut avoir plusieurs commentaires.

# \- Un commentaire appartient à un livre.

# \- Un utilisateur peut écrire plusieurs commentaires.

# 

# Les clés étrangères permettent de garantir la cohérence des relations entre les différentes tables.

# 

# \## Sécurité et gestion des droits

# 

# L'application utilise une authentification par token Bearer.

# 

# Lorsqu'un utilisateur se connecte :

# 

# 1\. Le frontend envoie son email et son mot de passe.

# 2\. Le backend vérifie les informations.

# 3\. Le backend retourne un token d'authentification.

# 4\. Le frontend conserve le token dans le localStorage.

# 5\. Axios ajoute automatiquement le token aux requêtes protégées.

# 

# Plusieurs règles de sécurité sont appliquées :

# 

# \- Seuls les utilisateurs connectés peuvent ajouter des livres.

# \- Un utilisateur ne peut modifier ou supprimer que ses propres livres.

# \- Un utilisateur ne peut modifier ou supprimer que ses propres commentaires.

# \- Un livre appartenant déjà à un autre utilisateur ne peut pas être ajouté à sa bibliothèque.

# \- Les informations sensibles des utilisateurs, notamment leur adresse email, ne sont pas exposées dans les relations retournées par l'API.

# 

# \## Configuration de l'API

# 

# L'adresse du backend peut être modifiée dans le frontend grâce à la variable d'environnement `VITE\_API\_URL`.

# 

# Par défaut, le client API utilise :

# 

# ```javascript

# import.meta.env.VITE\_API\_URL || 'http://localhost:3333/api/v1'

# ```

# 

# Pour utiliser une autre adresse, créer un fichier `.env` dans le frontend :

# 

# ```env

# VITE\_API\_URL=http://localhost:3333/api/v1

# ```

# 

# \## Validation des données

# 

# Les données envoyées au backend sont contrôlées avant leur enregistrement grâce à VineJS.

# 

# Exemples de validations :

# 

# \- Le titre d'un livre doit contenir au minimum deux caractères.

# \- Le nombre de pages doit être supérieur ou égal à 1.

# \- Les URLs des images et des PDF doivent être valides.

# \- La note d'un commentaire doit être comprise entre 0 et 5.

# \- Le commentaire peut contenir jusqu'à 2000 caractères.

# 

# Les erreurs de validation sont retournées au frontend afin d'être affichées à l'utilisateur.

# 

# \## Évolutions possibles

# 

# Plusieurs améliorations peuvent être envisagées :

# 

# \- Ajouter une page d'inscription dans le frontend.

# \- Compléter la gestion des auteurs (création, modification et suppression).

# \- Ajouter un système de recherche et de filtrage des livres.

# \- Ajouter une pagination au catalogue.

# \- Permettre de modifier et supprimer ses propres commentaires directement depuis l'interface.

# 

# \## Auteur

# 

# Projet réalisé dans le cadre du module \*\*P\_WEB\_295 – Passion Lecture\*\*.

# 



