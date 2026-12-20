import Book from '#models/book'
import User from '#models/user'
import { CommentFactory } from '#database/factories/comment_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class CommentSeeder extends BaseSeeder {
  /**
   * Données de démonstration (compte mona@passion-lecture.ch / password123) :
   * ce seeder ne s'exécute JAMAIS en production (sécurité P_App 183 – B2).
   */
  static environment = ['development', 'test']

  async run() {
    const books = await Book.all()
    const users = await User.all()

    const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)]

    // Crée 20 commentaires répartis sur les livres
    for (let i = 0; i < 20; i++) {
      await CommentFactory.merge({
        bookId: pick(books).id,
        userId: pick(users).id,
      }).create()
    }
  }
}
