import Author from '#models/author'
import User from '#models/user'
import { BookFactory } from '#database/factories/book_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class BookSeeder extends BaseSeeder {
  /**
   * Données de démonstration (compte mona@passion-lecture.ch / password123) :
   * ce seeder ne s'exécute JAMAIS en production (sécurité P_App 183 – B2).
   */
  static environment = ['development', 'test']

  async run() {
    const authors = await Author.all()
    const users = await User.all()

    // Crée 20 livres : chacun a un auteur, et 1 sur 3 est dans "Mes livres" d'un utilisateur
    const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)]

    for (let i = 0; i < 20; i++) {
      await BookFactory.merge({
        authorId: pick(authors).id,
        userId: i % 3 === 0 ? pick(users).id : null,
      }).create()
    }
  }
}
