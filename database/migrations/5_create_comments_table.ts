import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'comments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // text au lieu de string : un commentaire peut dépasser 255 caractères
      table.text('comments')
      // 0 = "Pas terminé" dans le formulaire du frontend, 5 = "Coup de coeur"
      table.integer('rating').notNullable().checkBetween([0, 5])

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
