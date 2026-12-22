/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'

// Page d'accueil de l'API : indique où trouver la documentation
router.get('/', () => {
  return { name: 'Passion Lecture API', docs: '/docs' }
})

// Route de test
router.get('test', async () => {
  return 'API is working!'
})

router
  .group(() => {
    /**
     * Authentification
     */
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())

    // Livres : la liste est publique, le détail et les modifications demandent d'être connecté
    // (qui peut modifier ou supprimer un livre est vérifié par BookPolicy)
    router
      .resource('books', controllers.Books)
      .apiOnly()
      .use(['store', 'show', 'update', 'destroy'], middleware.auth())

    // Routes imbriquées : commentaires d'un livre (/books/:book_id/comments)
    // Réservées aux membres connectés (vue détail d'un livre)
    router.resource('books.comments', controllers.Comments).apiOnly().use('*', middleware.auth())

    // Catégories : lecture publique, gestion réservée à l'admin (vérifiée par CategoryPolicy)
    router
      .resource('categories', controllers.Categories)
      .apiOnly()
      .use(['store', 'update', 'destroy'], middleware.auth())

    // Auteurs : lecture seule et publique
    router.resource('authors', controllers.Authors).only(['index', 'show'])
    // Routes imbriquées : livres d'un auteur (/authors/:author_id/books)
    router.resource('authors.books', controllers.Books).only(['index'])

    // Utilisateurs : profils publics réservés aux membres connectés
    // (la création d'un compte se fait avec /auth/signup)
    router
      .resource('users', controllers.Users)
      .only(['index', 'show', 'destroy'])
      .use('*', middleware.auth())
  })
  .prefix('/api/v1')

// Documentation Swagger au format YAML
router.get('swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger)
})

// Interface Swagger UI qui affiche le YAML de /swagger
router.get('docs', async () => {
  return AutoSwagger.default.ui('/swagger', swagger)
})
