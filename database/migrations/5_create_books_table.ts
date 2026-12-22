import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'books'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // Informations d'un ouvrage
      table.string('title').notNullable()
      table.integer('number_of_page').unsigned().notNullable()
      table.string('editor').notNullable()
      table.integer('year').notNullable() // année d'édition
      table.text('description').notNullable() // résumé (text car il peut dépasser 255 caractères)
      table.string('url_image').nullable() // image de couverture
      table.string('url_pdf').nullable() // extrait : lien relatif vers un fichier pdf

      // Relation : 1 livre → 1 catégorie
      table
        .integer('category_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('categories')
        .onDelete('SET NULL') // si la catégorie est supprimée, le livre reste mais sans catégorie

      // Relation : 1 livre → 1 auteur
      table
        .integer('author_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('authors')
        .onDelete('SET NULL') // si l'auteur est supprimé, le livre reste mais sans auteur

      // Relation : 1 livre → 1 utilisateur (celui qui a posté le livre)
      table
        .integer('user_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('users')
        .onDelete('SET NULL') // si l'utilisateur est supprimé, son livre reste dans le catalogue

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
