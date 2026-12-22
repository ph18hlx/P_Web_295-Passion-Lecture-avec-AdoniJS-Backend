import app from '@adonisjs/core/services/app'
import env from '#start/env'
import { defineConfig } from '@adonisjs/lucid'
const dbConfig = defineConfig({
  /**
   * Connexion utilisée par défaut pour toutes les requêtes.
   */
  connection: 'mysql',
  connections: {
    /**
     * Connexion MySQL
     */
    mysql: {
      client: 'mysql2',
      connection: {
        host: env.get('DB_HOST'),
        port: env.get('DB_PORT'),
        user: env.get('DB_USER'),
        password: env.get('DB_PASSWORD'),
        database: env.get('DB_DATABASE'),
        // MySQL 8.4 utilise l'authentification caching_sha2_password : sans connexion SSL,
        // mysql2 doit pouvoir demander la clé publique du serveur, sinon la connexion échoue.
        // L'option existe bien dans mysql2 mais pas encore dans les types de Lucid.
        // @ts-expect-error option mysql2 absente des types de Lucid
        allowPublicKeyRetrieval: true,
      },
      migrations: {
        naturalSort: true,
        paths: ['database/migrations'],
      },
      schemaGeneration: {
        enabled: true,
        rulesPaths: ['./database/schema_rules.js'],
      },
      debug: app.inDev,
    },
  },
})
export default dbConfig
