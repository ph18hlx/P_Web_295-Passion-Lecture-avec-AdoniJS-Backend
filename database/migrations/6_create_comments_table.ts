import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'comments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // Texte du commentaire (text car il peut dépasser 255 caractères)
      table.text('content').notNullable()
      // Appréciation : note entière de 0 à 5
      // La contrainte CHECK protège aussi la base si quelqu'un passe à côté de l'API
      table.integer('rating').notNullable().checkBetween([0, 5])

      // Relation : 1 commentaire → 1 livre
      table
        .integer('book_id')
        .unsigned()
        .notNullable() // un commentaire doit toujours être lié à un livre
        .references('id')
        .inTable('books')
        .onDelete('CASCADE') // si le livre est supprimé, ses commentaires sont supprimés aussi

      // Relation : 1 commentaire → 1 utilisateur
      table
        .integer('user_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL') // si l'utilisateur est supprimé, son commentaire reste mais sans auteur

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
