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

router.get('/', () => {
  return { hello: 'world' }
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

    /**
     * Livres : CRUD (lecture publique, écriture réservée aux utilisateurs connectés)
     */
    router
      .resource('books', controllers.Books)
      .apiOnly()
      .use(['store', 'update', 'destroy'], middleware.auth())

    // "Mes livres"
    router
      .group(() => {
        router.post('books/:id/my-books', [controllers.Books, 'addToMyBooks'])
        router.delete('books/:id/my-books', [controllers.Books, 'removeFromMyBooks'])
      })
      .use(middleware.auth())

    /**
     * Routes imbriquées
     *  - /books/:book_id/comments[/:id]  -> commentaires d'un livre
     *  - /authors/:author_id/books       -> livres d'un auteur
     */
    router
      .resource('books.comments', controllers.Comments)
      .apiOnly()
      .use(['store', 'update', 'destroy'], middleware.auth())

    router.resource('authors', controllers.Authors).only(['index', 'show'])
    router.resource('authors.books', controllers.Books).only(['index'])
  })
  .prefix('/api/v1')
