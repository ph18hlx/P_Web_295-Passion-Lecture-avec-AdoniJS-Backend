import Author from '#models/author'
import Category from '#models/category'
import User from '#models/user'
import { BookFactory } from '#database/factories/book_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class BookSeeder extends BaseSeeder {
  /**
   * Données de démonstration : ce seeder ne s'exécute JAMAIS en production.
   */
  static environment = ['development', 'test']

  async run() {
    // Les catégories, auteurs et utilisateurs doivent exister avant les livres
    // (d'où le numéro au début du nom des seeders)
    const categories = await Category.all()
    const authors = await Author.all()
    const users = await User.all()

    // Choisit un élément au hasard dans une liste
    const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)]

    // Crée 30 livres : chacun a une catégorie, un auteur et l'utilisateur qui l'a posté
    for (let i = 0; i < 30; i++) {
      await BookFactory.merge({
        categoryId: pick(categories).id,
        authorId: pick(authors).id,
        userId: pick(users).id,
      }).create()
    }
  }
}
