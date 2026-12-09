import { AuthorSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Book from './book.ts'

export default class Author extends AuthorSchema {
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
}
