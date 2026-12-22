import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { AuthorFactory } from '#database/factories/author_factory'

export default class AuthorSeeder extends BaseSeeder {
  /**
   * Données de démonstration : ce seeder ne s'exécute JAMAIS en production.
   */
  static environment = ['development', 'test']

  async run() {
    // Crée 20 auteurs
    await AuthorFactory.createMany(20)
  }
}
