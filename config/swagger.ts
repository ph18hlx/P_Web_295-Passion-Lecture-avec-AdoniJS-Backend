import path from 'node:path'
import url from 'node:url'

/**
 * Configuration de la documentation Swagger / OpenAPI (package adonis-autoswagger)
 * Documentation : http://localhost:3333/docs
 */
export default {
  path: path.dirname(url.fileURLToPath(import.meta.url)) + '/../',
  title: 'Passion Lecture API',
  version: '1.0.0',
  description: "Documentation de l'API REST de Passion Lecture",
  // Les routes sont de la forme /api/v1/books : le 3e segment (books) sert à les regrouper
  tagIndex: 3,
  productionEnv: 'production', // optional
  info: {
    title: 'Passion Lecture API',
    version: '1.0.0',
    description: "Documentation de l'API REST de Passion Lecture",
  },
  // false : les champs sont affichés en camelCase, comme dans le JSON renvoyé par l'API
  snakeCase: false,

  debug: false, // set to true, to get some useful debug output
  ignore: ['/swagger', '/docs'],
  preferredPutPatch: 'PUT', // if PUT/PATCH are provided for the same route, prefer PUT
  common: {
    parameters: {}, // OpenAPI conform parameters that are commonly used
    headers: {}, // OpenAPI conform headers that are commonly used
  },
  // Les routes qui utilisent le middleware auth sont marquées comme protégées (cadenas)
  authMiddlewares: ['auth', 'auth:api'],
  defaultSecurityScheme: 'BearerAuth', // optional
  persistAuthorization: true, // persist authorization between reloads on the swagger page
  showFullPath: false, // the path displayed after endpoint summary
}
