import { CategorySchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Book from '#models/book'

/**
 * Catégorie d'ouvrage (Roman, Manga, ...).
 * Les colonnes sont générées dans database/schema.ts à partir des migrations.
 */
export default class Category extends CategorySchema {
  // Relation : 1 catégorie → N livres
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
}
