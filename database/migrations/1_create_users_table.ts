import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      // Pseudo affiché sur le site
      table.string('full_name').nullable()
      table.string('email', 254).notNullable().unique()
      // Mot de passe haché automatiquement par withAuthFinder (voir le modèle User)
      table.string('password').notNullable()

      // Rôle de l'utilisateur : 'user' ou 'admin'
      // Valeur par défaut 'user' : un compte créé par l'inscription n'est jamais admin
      table.string('role').notNullable().defaultTo('user')

      // created_at sert de date d'entrée dans le site
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
