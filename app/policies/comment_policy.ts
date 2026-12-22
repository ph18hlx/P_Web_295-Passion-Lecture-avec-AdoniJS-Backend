import type User from '#models/user'
import type Comment from '#models/comment'
import { BasePolicy } from '@adonisjs/bouncer'
import type { AuthorizerResponse } from '@adonisjs/bouncer/types'

/**
 * Droits sur les commentaires.
 * Contrairement au projet du cours, un commentaire est directement lié à un utilisateur
 * (comment.userId) : pas besoin de passer par une autre table pour trouver son auteur.
 */
export default class CommentPolicy extends BasePolicy {
  // Peut modifier un commentaire : l'admin ou l'auteur du commentaire
  update(user: User, comment: Comment): AuthorizerResponse {
    return user.role === 'admin' || comment.userId === user.id
  }

  // Peut supprimer un commentaire : l'admin ou l'auteur du commentaire
  delete(user: User, comment: Comment): AuthorizerResponse {
    return user.role === 'admin' || comment.userId === user.id
  }
}
