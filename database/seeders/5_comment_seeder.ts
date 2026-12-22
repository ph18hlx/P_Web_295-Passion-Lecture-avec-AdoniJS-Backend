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

    // Choisit un élément au hasard dans une liste
    const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)]

    // Crée 60 commentaires (avec une appréciation) répartis sur les livres
    for (let i = 0; i < 60; i++) {
      await CommentFactory.merge({
        bookId: pick(books).id,
        userId: pick(users).id,
      }).create()
    }
  }
}
