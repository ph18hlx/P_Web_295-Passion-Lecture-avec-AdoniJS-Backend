import { BookSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Author from '#models/author'
import Category from '#models/category'
import Comment from '#models/comment'
import User from '#models/user'

/**
 * Ouvrage du catalogue.
 * Les colonnes (title, numberOfPage, ...) sont générées dans database/schema.ts.
 */
export default class Book extends BookSchema {
  // Relation : 1 livre → 1 catégorie
  @belongsTo(() => Category)
  declare category: BelongsTo<typeof Category>

  // Relation : 1 livre → 1 auteur
  @belongsTo(() => Author)
  declare author: BelongsTo<typeof Author>

  // Relation : 1 livre → 1 utilisateur (celui qui a posté le livre, seul à pouvoir le modifier)
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  // Relation : 1 livre → N commentaires (chaque commentaire contient une appréciation de 0 à 5)
  @hasMany(() => Comment)
  declare comments: HasMany<typeof Comment>
}
