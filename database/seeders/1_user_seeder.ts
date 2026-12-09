import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class UserSeeder extends BaseSeeder {
  async run() {
    // Utilisateur de test pour se connecter depuis le frontend
    await User.firstOrCreate(
      { email: 'mona@passion-lecture.ch' },
      { fullName: 'Mona Lit', password: 'password123' }
    )
  }
}
