import Author from '#models/author'
import { getAuthorsQueryValidator } from '#validators/author'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Auteurs (écrivains), en lecture seule.
 * Un auteur est créé automatiquement lors de l'ajout d'un livre (voir BooksController.store).
 * Les livres d'un auteur : GET /authors/:author_id/books (géré par BooksController.index).
 */
export default class AuthorsController {
  /**
   * Afficher la liste des auteurs, triés par nom puis prénom
   * Exemple de recherche : GET /authors?search=hugo
   */
  async index({ request, response }: HttpContext) {
    // Récupère et valide les paramètres de la requête
    const { search } = await request.validateUsing(getAuthorsQueryValidator)

    const query = Author.query().orderBy('lastname', 'asc').orderBy('firstname', 'asc')

    // Recherche sur le prénom et le nom de l'auteur
    if (search) {
      query.where((subQuery) => {
        subQuery.whereILike('firstname', `%${search}%`).orWhereILike('lastname', `%${search}%`)
      })
    }

    const authors = await query

    return response.ok(authors)
  }

  /**
   * Afficher un auteur
   */
  async show({ params, response }: HttpContext) {
    // findOrFail renvoie une erreur 404 si l'auteur n'existe pas
    const author = await Author.findOrFail(params.id)

    return response.ok(author)
  }
}
