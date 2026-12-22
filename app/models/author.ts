import { AuthorSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Book from '#models/book'

/**
 * Écrivain d'un ou plusieurs ouvrages.
 * Un auteur est créé automatiquement lors de l'ajout d'un livre (voir BooksController.store).
 */
export default class Author extends AuthorSchema {
  // Relation : 1 auteur → N livres
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
}
