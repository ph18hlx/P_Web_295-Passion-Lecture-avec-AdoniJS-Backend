import Category from '#models/category'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class CategorySeeder extends BaseSeeder {
  /**
   * Données de démonstration : ce seeder ne s'exécute JAMAIS en production.
   */
  static environment = ['development', 'test']

  async run() {
    // Catégories utilisées par le frontend (chacune a sa couleur de couverture)
    await Category.createMany([
      { name: 'Roman' },
      { name: 'Bande dessinée' },
      { name: 'Manga' },
      { name: 'Science-fiction' },
    ])
  }
}
