import Author from '#models/author'
import Book from '#models/book'
import { bookUpdateValidator, bookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  /**
   * Liste des livres (avec leur auteur), du plus ancien au plus récent
   * GET /books  ou  GET /authors/:author_id/books (livres d'un seul auteur)
   */
  async index({ params }: HttpContext) {
    const query = Book.query().preload('author').orderBy('id', 'asc')

    if (params.author_id) {
      query.where('authorId', params.author_id)
    }

    return query
  }

  /**
   * Création d'un livre : il est directement ajouté à "Mes livres" de l'utilisateur connecté
   */
  async store({ request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const { authorFirstname, authorLastname, ...data } = await request.validateUsing(bookValidator)

    const author = await Author.firstOrCreate({
      firstname: authorFirstname,
      lastname: authorLastname,
    })

    const book = await Book.create({ ...data, authorId: author.id, userId: user.id })
    await book.load('author')

    return response.created(book)
  }

  /**
   * Détail d'un livre
   */
  async show({ params }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    await book.load('author')
    await book.load('user')

    // on n'expose que l'id et le nom du propriétaire (jamais son email)
    return book.serialize({
      relations: { user: { fields: { pick: ['id', 'fullName'] } } },
    })
  }

  /**
   * Modification d'un livre (uniquement par l'utilisateur qui l'a dans "Mes livres")
   */
  async update({ params, request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)

    if (book.userId !== user.id) {
      return response.forbidden({ message: 'Ce livre ne fait pas partie de vos livres' })
    }

    const { authorFirstname, authorLastname, ...data } =
      await request.validateUsing(bookUpdateValidator)

    book.merge(data)

    // si le nom ou le prénom de l'auteur change, on retrouve (ou crée) le bon auteur
    if (authorFirstname || authorLastname) {
      await book.load('author')
      const author = await Author.firstOrCreate({
        firstname: authorFirstname ?? book.author?.firstname,
        lastname: authorLastname ?? book.author?.lastname,
      })
      book.authorId = author.id
    }

    await book.save()
    await book.load('author')

    return book
  }

  /**
   * Suppression définitive d'un livre (uniquement par l'utilisateur qui l'a dans "Mes livres")
   */
  async destroy({ params, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)

    if (book.userId !== user.id) {
      return response.forbidden({ message: 'Ce livre ne fait pas partie de vos livres' })
    }

    await book.delete()

    return response.noContent()
  }

  /**
   * "Ajouter à mes livres" : possible si personne d'autre ne l'a déjà
   */
  async addToMyBooks({ params, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)

    if (book.userId && book.userId !== user.id) {
      return response.conflict({ message: 'Ce livre est déjà dans les livres de quelqu’un d’autre' })
    }

    book.userId = user.id
    await book.save()
    await book.load('author')

    return book
  }

  /**
   * "Supprimer" de mes livres : le livre reste dans le catalogue, il n'a juste plus de propriétaire
   */
  async removeFromMyBooks({ params, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)

    if (book.userId !== user.id) {
      return response.forbidden({ message: 'Ce livre ne fait pas partie de vos livres' })
    }

    book.userId = null
    await book.save()
    await book.load('author')

    return book
  }
}
