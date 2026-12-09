import Book from '#models/book'
import Comment from '#models/comment'
import { commentValidator } from '#validators/comment'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * On n'expose que l'id et le nom de l'auteur d'un commentaire (jamais son email)
 */
const serializeComment = (comment: Comment) =>
  comment.serialize({
    relations: { user: { fields: { pick: ['id', 'fullName'] } } },
  })

/**
 * Ressource imbriquée : /books/:book_id/comments
 */
export default class CommentsController {
  /**
   * Commentaires d'un livre : GET /books/:book_id/comments
   */
  async index({ params }: HttpContext) {
    const book = await Book.findOrFail(params.book_id)

    const comments = await Comment.query()
      .where('bookId', book.id)
      .preload('user')
      .orderBy('id', 'asc')

    return comments.map(serializeComment)
  }

  /**
   * Ajout d'un commentaire : POST /books/:book_id/comments
   */
  async store({ params, request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.book_id)
    const data = await request.validateUsing(commentValidator)

    const comment = await Comment.create({ ...data, bookId: book.id, userId: user.id })
    await comment.load('user')

    return response.created(serializeComment(comment))
  }

  /**
   * Un commentaire d'un livre : GET /books/:book_id/comments/:id
   */
  async show({ params }: HttpContext) {
    const comment = await Comment.query()
      .where('id', params.id)
      .where('bookId', params.book_id)
      .preload('user')
      .firstOrFail()

    return serializeComment(comment)
  }

  /**
   * Modification de son propre commentaire : PUT/PATCH /books/:book_id/comments/:id
   */
  async update({ params, request, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const comment = await Comment.query()
      .where('id', params.id)
      .where('bookId', params.book_id)
      .firstOrFail()

    if (comment.userId !== user.id) {
      return response.forbidden({ message: 'Ce commentaire n’est pas le vôtre' })
    }

    comment.merge(await request.validateUsing(commentValidator))
    await comment.save()
    await comment.load('user')

    return serializeComment(comment)
  }

  /**
   * Suppression de son propre commentaire : DELETE /books/:book_id/comments/:id
   */
  async destroy({ params, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const comment = await Comment.query()
      .where('id', params.id)
      .where('bookId', params.book_id)
      .firstOrFail()

    if (comment.userId !== user.id) {
      return response.forbidden({ message: 'Ce commentaire n’est pas le vôtre' })
    }

    await comment.delete()

    return response.noContent()
  }
}
