import Author from '#models/author'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthorsController {
  /**
   * Liste des auteurs : GET /authors
   */
  async index({}: HttpContext) {
    return Author.query().orderBy('lastname', 'asc')
  }

  /**
   * Détail d'un auteur : GET /authors/:id
   */
  async show({ params }: HttpContext) {
    return Author.findOrFail(params.id)
  }
}
