import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { AuthorFactory } from '#database/factories/author_factory'

export default class AuthorSeeder extends BaseSeeder {
  async run() {
    // Crée 20 auteurs
    await AuthorFactory.createMany(20)
  }
}
