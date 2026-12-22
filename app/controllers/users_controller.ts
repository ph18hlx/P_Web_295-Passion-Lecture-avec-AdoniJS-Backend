import User from '#models/user'
import UserPolicy from '#policies/user_policy'
import { getUsersQueryValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Profils publics des utilisateurs (réservés aux membres connectés).
 *
 * On ne renvoie jamais l'email ni le mot de passe : seulement le pseudo, le rôle
 * et la date d'entrée dans le site (created_at). Pour créer un compte, voir NewAccountController.
 */
export default class UsersController {
  /**
   * Afficher la liste paginée des utilisateurs
   * Exemple : GET /users?page=1&limit=10&search=mona
   */
  async index({ request, response }: HttpContext) {
    // Récupère et valide les paramètres de la requête
    const { page = 1, limit = 10, search } = await request.validateUsing(getUsersQueryValidator)

    const query = User.query().orderBy('full_name', 'asc')

    // Recherche sur le pseudo
    if (search) {
      query.whereILike('full_name', `%${search}%`)
    }

    const users = await query.paginate(page, limit)
    users.baseUrl('/api/v1/users')
    users.queryString({ limit, search })

    // Seuls les champs publics sont renvoyés
    return response.ok(
      users.serialize({ fields: { pick: ['id', 'fullName', 'role', 'createdAt'] } })
    )
  }

  /**
   * Afficher le profil d'un utilisateur
   *
   * Contient le nombre d'ouvrages proposés, le nombre d'appréciations / commentaires faits
   * (chaque commentaire contient une appréciation) et la liste de ses ouvrages.
   */
  async show({ params, response }: HttpContext) {
    const user = await User.query()
      .where('id', params.id)
      .preload('books', (booksQuery) => {
        // ses livres, du plus récent au plus ancien, avec leur auteur et leur catégorie
        booksQuery.preload('author').preload('category').orderBy('created_at', 'desc')
      })
      .preload('comments')
      .firstOrFail()

    return response.ok({
      id: user.id,
      fullName: user.fullName,
      role: user.role,
      createdAt: user.createdAt,
      booksCount: user.books.length,
      commentsCount: user.comments.length,
      books: user.books,
    })
  }

  /**
   * Supprimer un compte (l'utilisateur lui-même ou l'admin)
   *
   * Ses livres et commentaires restent sur le site, sans utilisateur (ON DELETE SET NULL),
   * ses jetons OAT sont supprimés (ON DELETE CASCADE).
   */
  async destroy({ params, response, bouncer }: HttpContext) {
    const user = await User.findOrFail(params.id)

    // Vérifie les permissions de l'utilisateur connecté (voir app/policies/user_policy.ts)
    if (await bouncer.with(UserPolicy).denies('delete', user)) {
      return response.forbidden({ message: "Vous n'avez pas le droit de supprimer ce compte" })
    }

    await user.delete()

    return response.noContent()
  }
}
