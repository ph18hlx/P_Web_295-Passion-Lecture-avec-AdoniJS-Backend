import type User from '#models/user'
import { BasePolicy } from '@adonisjs/bouncer'
import type { AuthorizerResponse } from '@adonisjs/bouncer/types'

/**
 * Droits sur les catégories : seul l'admin peut les gérer.
 * Tout le monde peut les lire (routes index et show publiques).
 */
export default class CategoryPolicy extends BasePolicy {
  create(user: User): AuthorizerResponse {
    return user.role === 'admin'
  }

  update(user: User): AuthorizerResponse {
    return user.role === 'admin'
  }

  delete(user: User): AuthorizerResponse {
    return user.role === 'admin'
  }
}
