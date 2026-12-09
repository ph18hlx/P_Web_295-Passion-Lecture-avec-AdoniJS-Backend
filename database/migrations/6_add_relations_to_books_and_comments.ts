import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.alterTable('books', (table) => {
      // auteur du livre
      table.integer('author_id').unsigned().references('id').inTable('authors').onDelete('SET NULL')
      // utilisateur qui a le livre dans "Mes livres" (null = personne)
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('SET NULL')
    })

    this.schema.alterTable('comments', (table) => {
      // livre commenté (le commentaire disparait avec le livre)
      table
        .integer('book_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('books')
        .onDelete('CASCADE')
      // auteur du commentaire
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('SET NULL')
    })
  }

  async down() {
    this.schema.alterTable('comments', (table) => {
      table.dropForeign('user_id')
      table.dropForeign('book_id')
      table.dropColumn('user_id')
      table.dropColumn('book_id')
    })

    this.schema.alterTable('books', (table) => {
      table.dropForeign('user_id')
      table.dropForeign('author_id')
      table.dropColumn('user_id')
      table.dropColumn('author_id')
    })
  }
}
