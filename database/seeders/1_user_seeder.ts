import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class UserSeeder extends BaseSeeder {
  /**
   * Données de démonstration (compte mona@passion-lecture.ch / password123) :
   * ce seeder ne s'exécute JAMAIS en production (sécurité P_App 183 – B2).
   */
  static environment = ['development', 'test']

  async run() {
    // Utilisateur de test pour se connecter depuis le frontend
    await User.firstOrCreate(
      { email: 'mona@passion-lecture.ch' },
      { fullName: 'Mona Lit', password: 'password123' }
    )
  }
}
