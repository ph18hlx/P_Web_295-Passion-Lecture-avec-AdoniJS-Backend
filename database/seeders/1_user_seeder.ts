import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class UserSeeder extends BaseSeeder {
  /**
   * Données de démonstration : ce seeder ne s'exécute JAMAIS en production
   * (les mots de passe ci-dessous sont publics, voir le README).
   */
  static environment = ['development', 'test']

  async run() {
    // Le mot de passe est automatiquement haché grâce à withAuthFinder (modèle User)
    // firstOrCreate : relancer le seeder ne crée pas de doublon
    await User.firstOrCreate(
      { email: 'admin@passion-lecture.ch' },
      { fullName: 'Admin', password: 'admin12345', role: 'admin' }
    )

    // Utilisateurs "normaux" pour tester les droits depuis le frontend ou Bruno
    await User.firstOrCreate(
      { email: 'mona@passion-lecture.ch' },
      { fullName: 'Mona Lit', password: 'password123', role: 'user' }
    )
    await User.firstOrCreate(
      { email: 'paul@passion-lecture.ch' },
      { fullName: 'Paul Lecteur', password: 'password123', role: 'user' }
    )
  }
}
