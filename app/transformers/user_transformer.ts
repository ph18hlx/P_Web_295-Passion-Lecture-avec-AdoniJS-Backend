import type User from '#models/user'
import { BaseTransformer } from '@adonisjs/core/transformers'

/**
 * Définit les champs de l'utilisateur renvoyés après le login, l'inscription
 * et dans le profil. Le mot de passe n'y figure pas : même si une colonne sensible
 * est ajoutée un jour à la table users, elle ne sera pas envoyée par erreur.
 */
export default class UserTransformer extends BaseTransformer<User> {
  toObject() {
    return this.pick(this.resource, [
      'id',
      'fullName',
      'email',
      'role', // utilisé par le frontend pour afficher les actions de l'admin
      'createdAt',
      'updatedAt',
      'initials',
    ])
  }
}
