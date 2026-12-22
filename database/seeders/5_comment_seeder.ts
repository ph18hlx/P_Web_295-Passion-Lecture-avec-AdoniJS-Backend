import Book from '#models/book'
import User from '#models/user'
import { CommentFactory } from '#database/factories/comment_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class CommentSeeder extends BaseSeeder {
  /**
   * Données de démonstration : ce seeder ne s'exécute JAMAIS en production.
   */
  static environment = ['development', 'test']

  async run() {
    const books = await Book.all()
    const users = await User.all()

    // Crée 60 commentaires (avec une appréciation) : 2 par livre, écrits à tour de rôle
    // par les utilisateurs (pas de Math.random(), voir 4_book_seeder)
    for (let i = 0; i < 60; i++) {
      await CommentFactory.merge({
        bookId: books[i % books.length].id,
        userId: users[i % users.length].id,
      }).create()
    }
  }
}
