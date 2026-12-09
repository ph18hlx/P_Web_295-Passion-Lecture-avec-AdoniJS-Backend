import { BookSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Author from './author.ts'
import Comment from './comment.ts'
import User from './user.ts'

export default class Book extends BookSchema {
  @belongsTo(() => Author)
  declare author: BelongsTo<typeof Author>

  // utilisateur qui a ce livre dans "Mes livres"
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => Comment)
  declare comments: HasMany<typeof Comment>
}
