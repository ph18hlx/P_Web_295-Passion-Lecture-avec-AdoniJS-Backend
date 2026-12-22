import Book from '#models/book'
import Comment from '#models/comment'
import CommentPolicy from '#policies/comment_policy'
import { commentValidator } from '#validators/comment'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Options de sérialisation : de l'auteur d'un commentaire, on ne renvoie que l'id et le pseudo
 * (jamais l'email).
 */
const commentSerialization = {
  relations: { user: { fields: { pick: ['id', 'fullName'] } } },
}

/**
 * Commentaires (appréciation de 0 à 5 + texte) d'un livre.
 * Ressource imbriquée : toutes les routes commencent par /books/:book_id/comments
 * Toutes les routes demandent d'être connecté (vue détail réservée aux membres).
 */
export default class CommentsController {
  /**
   * Afficher tous les commentaires du livre book_id
   */
  async index({ params, response }: HttpContext) {
    // Récupération du livre dont l'id est en paramètre (404 s'il n'existe pas)
    const book = await Book.findOrFail(params.book_id)

    // Chargement des commentaires et, pour chaque commentaire, de son auteur
    await book.load('comments', (query) => {
      query.preload('user').orderBy('created_at', 'desc')
    })

    return response.ok(book.comments.map((comment) => comment.serialize(commentSerialization)))
  }

  /**
   * Ajouter un commentaire au livre book_id
   *
   * L'auteur du commentaire est l'utilisateur connecté (on ne lui fait pas confiance
   * pour envoyer son propre id).
   */
  async store({ params, request, response, auth }: HttpContext) {
    // Vérification de l'existence du livre
    const book = await Book.findOrFail(params.book_id)

    // Récupération et validation des données
    const { rating, content } = await request.validateUsing(commentValidator)

    // Récupération de l'utilisateur connecté
    const user = auth.getUserOrFail()

    // Création du commentaire lié au livre et à l'utilisateur
    const comment = await Comment.create({ rating, content, bookId: book.id, userId: user.id })
    await comment.load('user')

    // Réponse 201 avec le commentaire créé
    return response.created(comment.serialize(commentSerialization))
  }

  /**
   * Afficher un commentaire du livre book_id
   */
  async show({ params, response }: HttpContext) {
    // Vérifie que le commentaire appartient bien au livre (404 sinon)
    const comment = await Comment.query()
      .where('id', params.id)
      .where('book_id', params.book_id)
      .preload('user')
      .firstOrFail()

    return response.ok(comment.serialize(commentSerialization))
  }

  /**
   * Modifier un commentaire du livre book_id (auteur du commentaire ou admin)
   *
   * Si un admin modifie le commentaire, l'auteur (userId) n'est pas changé.
   */
  async update({ params, request, response, bouncer }: HttpContext) {
    // Récupération et validation des données
    const { rating, content } = await request.validateUsing(commentValidator)

    // Vérifie que le commentaire appartient bien au livre
    const comment = await Comment.query()
      .where('id', params.id)
      .where('book_id', params.book_id)
      .firstOrFail()

    // Vérifie les permissions de l'utilisateur connecté (voir app/policies/comment_policy.ts)
    if (await bouncer.with(CommentPolicy).denies('update', comment)) {
      return response.forbidden({
        message:
          "Vous n'êtes pas l'auteur de ce commentaire. Vous n'avez pas le droit de le modifier",
      })
    }

    // Mise à jour
    comment.merge({ rating, content })
    await comment.save()
    await comment.load('user')

    // Réponse 200 avec le commentaire modifié
    return response.ok(comment.serialize(commentSerialization))
  }

  /**
   * Supprimer un commentaire du livre book_id (auteur du commentaire ou admin)
   */
  async destroy({ params, response, bouncer }: HttpContext) {
    // Récupère le commentaire à supprimer
    const comment = await Comment.query()
      .where('id', params.id)
      .where('book_id', params.book_id)
      .firstOrFail()

    // Vérifie les permissions de l'utilisateur connecté
    if (await bouncer.with(CommentPolicy).denies('delete', comment)) {
      return response.forbidden({
        message:
          "Vous n'êtes pas l'auteur de ce commentaire. Vous n'avez pas le droit de le supprimer",
      })
    }

    await comment.delete()

    // Réponse 204 sans contenu
    return response.noContent()
  }
}
