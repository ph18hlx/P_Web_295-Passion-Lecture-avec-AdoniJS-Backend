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

    // Crée 30 livres : chacun a une catégorie, un auteur et l'utilisateur qui l'a posté.
    // Les éléments sont répartis à tour de rôle (i % longueur) plutôt qu'au hasard :
    // les données de test sont toujours les mêmes et CodeQL ne signale pas de Math.random()
    for (let i = 0; i < 30; i++) {
      await BookFactory.merge({
        categoryId: categories[i % categories.length].id,
        authorId: authors[i % authors.length].id,
        userId: users[i % users.length].id,
      }).create()
    }
  }
}
