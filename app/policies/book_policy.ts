import type User from '#models/user'
import type Book from '#models/book'
import { BasePolicy } from '@adonisjs/bouncer'
import type { AuthorizerResponse } from '@adonisjs/bouncer/types'

/**
 * Droits sur les livres.
 * Utilisation dans un contrôleur : bouncer.with(BookPolicy).denies('update', book)
 */
export default class BookPolicy extends BasePolicy {
  // Peut modifier un livre : l'admin ou l'utilisateur qui a posté le livre
  update(user: User, book: Book): AuthorizerResponse {
    return user.role === 'admin' || book.userId === user.id
  }

  // Peut supprimer un livre : l'admin ou l'utilisateur qui a posté le livre
  delete(user: User, book: Book): AuthorizerResponse {
    return user.role === 'admin' || book.userId === user.id
  }
}
