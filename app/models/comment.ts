import { CommentSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Book from '#models/book'
import User from '#models/user'

/**
 * Appréciation (note de 0 à 5) et commentaire d'un utilisateur sur un livre.
 */
export default class Comment extends CommentSchema {
  // Relation : 1 commentaire → 1 livre
  @belongsTo(() => Book)
  declare book: BelongsTo<typeof Book>

  // Relation : 1 commentaire → 1 utilisateur (l'auteur du commentaire)
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
