import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'books'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // ajout des colonnes d'un livre
      table.string('title').notNullable()
      table.string('categorie').notNullable()
      table.integer('numberOfPage').notNullable().unsigned()
      table.string('editor').notNullable()
      table.integer('year').notNullable()
      table.text('description').notNullable()
      table.string('urlImage')
      table.string('urlPdf')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
