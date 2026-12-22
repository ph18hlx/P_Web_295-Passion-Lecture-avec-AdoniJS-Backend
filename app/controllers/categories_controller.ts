import Category from '#models/category'
import CategoryPolicy from '#policies/category_policy'
import { categoryValidator, getCategoriesQueryValidator } from '#validators/category'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Catégories d'ouvrages.
 * Lecture publique (le frontend en a besoin pour la liste par catégorie et les formulaires),
 * création, modification et suppression réservées à l'admin (voir CategoryPolicy).
 */
export default class CategoriesController {
  /**
   * Afficher la liste des catégories, triées par nom
   * Exemple de recherche : GET /categories?search=man
   */
  async index({ request, response }: HttpContext) {
    // Récupère et valide les paramètres de la requête
    const { search } = await request.validateUsing(getCategoriesQueryValidator)

    const query = Category.query().orderBy('name', 'asc')

    // Recherche sur le nom de la catégorie
    if (search) {
      query.whereILike('name', `%${search}%`)
    }

    const categories = await query

    return response.ok(categories)
  }

  /**
   * Afficher une catégorie
   */
  async show({ params, response }: HttpContext) {
    // findOrFail renvoie une erreur 404 si la catégorie n'existe pas
    const category = await Category.findOrFail(params.id)

    return response.ok(category)
  }

  /**
   * Ajouter une catégorie (admin)
   */
  async store({ request, response, bouncer }: HttpContext) {
    // Vérifie que l'utilisateur connecté est admin
    if (await bouncer.with(CategoryPolicy).denies('create')) {
      return response.forbidden({ message: 'Seul un administrateur peut ajouter une catégorie' })
    }

    // Récupération et validation des données (le nom doit être unique)
    const { name } = await request.validateUsing(categoryValidator)

    const category = await Category.create({ name })

    // Réponse 201 avec la catégorie créée
    return response.created(category)
  }

  /**
   * Modifier une catégorie (admin)
   */
  async update({ params, request, response, bouncer }: HttpContext) {
    if (await bouncer.with(CategoryPolicy).denies('update')) {
      return response.forbidden({ message: 'Seul un administrateur peut modifier une catégorie' })
    }

    const category = await Category.findOrFail(params.id)
    const { name } = await request.validateUsing(categoryValidator)

    category.merge({ name })
    await category.save()

    return response.ok(category)
  }

  /**
   * Supprimer une catégorie (admin)
   *
   * Les livres de cette catégorie ne sont pas supprimés : leur category_id passe à NULL
   * (ON DELETE SET NULL dans la migration des livres).
   */
  async destroy({ params, response, bouncer }: HttpContext) {
    if (await bouncer.with(CategoryPolicy).denies('delete')) {
      return response.forbidden({ message: 'Seul un administrateur peut supprimer une catégorie' })
    }

    const category = await Category.findOrFail(params.id)
    await category.delete()

    // Réponse 204 sans contenu
    return response.noContent()
  }
}
