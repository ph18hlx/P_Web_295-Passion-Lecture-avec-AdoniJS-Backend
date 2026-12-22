import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Book from '#models/book'
import Comment from '#models/comment'

/**
 * Utilisateur du site.
 *
 * withAuthFinder(hash) :
 * - ajoute User.verifyCredentials(email, password) utilisée pour le login
 * - hache automatiquement le mot de passe lors de l'enregistrement
 */
export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  // Permet de créer, vérifier et supprimer les jetons OAT (table auth_access_tokens)
  static accessTokens = DbAccessTokensProvider.forModel(User)

  // Jeton utilisé pour la requête en cours (rempli par le middleware auth)
  declare currentAccessToken?: AccessToken

  // Relation : 1 utilisateur → N livres postés
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>

  // Relation : 1 utilisateur → N commentaires
  @hasMany(() => Comment)
  declare comments: HasMany<typeof Comment>

  /**
   * Initiales affichées dans le JSON de l'utilisateur (ex. "Mona Lit" → "ML").
   * Sans pseudo, on utilise le début de l'email.
   */
  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.email.split('@')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}
