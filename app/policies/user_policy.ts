import type User from '#models/user'
import { BasePolicy } from '@adonisjs/bouncer'
import type { AuthorizerResponse } from '@adonisjs/bouncer/types'

/**
 * Droits sur les comptes utilisateurs.
 * Le premier paramètre est l'utilisateur connecté, le second le compte visé.
 */
export default class UserPolicy extends BasePolicy {
  // Peut supprimer un compte : l'admin, ou l'utilisateur qui supprime son propre compte
  delete(user: User, target: User): AuthorizerResponse {
    return user.role === 'admin' || user.id === target.id
  }
}
