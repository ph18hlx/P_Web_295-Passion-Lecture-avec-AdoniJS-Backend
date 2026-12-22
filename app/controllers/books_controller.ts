import Author from '#models/author'
import Book from '#models/book'
import BookPolicy from '#policies/book_policy'
import { bookUpdateValidator, bookValidator, getBooksQueryValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * Options de sérialisation : de l'utilisateur qui a posté le livre (et des auteurs des
 * commentaires), on ne renvoie que l'id et le pseudo, jamais l'email.
 */
const publicUser = { fields: { pick: ['id', 'fullName'] } }
const bookSerialization = {
  relations: {
    user: publicUser,
    comments: { relations: { user: publicUser } },
  },
}

export default class BooksController {
  /**
   * Afficher la liste paginée des livres
   *
   * GET /books               : tous les livres
   * GET /authors/:id/books   : livres d'un auteur
   * Paramètres possibles : page, limit, sort, order, categoryId, authorId, userId, search
   * Exemple pour la page d'accueil (5 derniers livres) : /books?sort=created_at&order=desc&limit=5
   */
  async index({ params, request, response }: HttpContext) {
    // Récupère et valide les paramètres de la requête
    const {
      page = 1,
      limit = 10,
      sort = 'title',
      order = 'asc',
      categoryId,
      authorId = params.author_id, // fourni par la route imbriquée /authors/:author_id/books
      userId,
      search,
    } = await request.validateUsing(getBooksQueryValidator)

    // Construction de la requête (sans await : elle n'est pas encore exécutée)
    // On précharge la catégorie, l'auteur et l'utilisateur qui a posté chaque livre
    const query = Book.query().preload('category').preload('author').preload('user')

    // Filtres
    if (categoryId) {
      query.where('category_id', categoryId)
    }
    if (authorId) {
      query.where('author_id', authorId)
    }
    if (userId) {
      query.where('user_id', userId)
    }

    // Recherche sur le titre et l'éditeur
    if (search) {
      query.where((subQuery) => {
        subQuery.whereILike('title', `%${search}%`).orWhereILike('editor', `%${search}%`)
      })
    }

    // Tri par le champ demandé, puis par id pour garder un ordre stable entre les pages
    query.orderBy(sort, order).orderBy('id', order)

    // Exécution de la requête et pagination (seuls les livres de la page sont chargés)
    const books = await query.paginate(page, limit)

    // Liens des pages (firstPageUrl, nextPageUrl, ...) avec le bon chemin et les mêmes filtres
    books.baseUrl('/api/v1/books')
    books.queryString({ limit, sort, order, categoryId, authorId, userId, search })

    // Réponse 200 avec { meta, data }
    return response.ok(books.serialize(bookSerialization))
  }

  /**
   * Ajouter un livre (utilisateur connecté)
   *
   * Le livre est lié à l'utilisateur connecté : lui seul (et l'admin) pourra le modifier.
   * L'auteur est envoyé par son prénom et son nom : on le retrouve, ou on le crée s'il n'existe pas.
   */
  async store({ request, response, auth }: HttpContext) {
    // Récupération de l'utilisateur connecté (garanti par le middleware auth)
    const user = auth.getUserOrFail()

    // Récupération et validation des données ; on sépare l'auteur des champs du livre
    const { authorFirstname, authorLastname, ...data } = await request.validateUsing(bookValidator)

    // Retrouve l'auteur ou le crée s'il n'existe pas encore
    const author = await Author.firstOrCreate({
      firstname: authorFirstname,
      lastname: authorLastname,
    })

    // Création du livre
    const book = await Book.create({ ...data, authorId: author.id, userId: user.id })

    // Chargement des relations pour renvoyer un livre complet
    await book.load('category')
    await book.load('author')
    await book.load('user')

    // Réponse 201 avec le livre créé
    return response.created(book.serialize(bookSerialization))
  }

  /**
   * Afficher un livre (utilisateur connecté)
   *
   * Contient la catégorie, l'auteur, l'utilisateur qui l'a posté et les commentaires.
   * La moyenne des appréciations est calculée par le frontend à partir des commentaires.
   */
  async show({ params, response }: HttpContext) {
    // firstOrFail renvoie une erreur 404 si le livre n'existe pas
    const book = await Book.query()
      .where('id', params.id)
      .preload('category')
      .preload('author')
      .preload('user')
      .preload('comments', (commentsQuery) => {
        // pour chaque commentaire, on précharge son auteur, du plus récent au plus ancien
        commentsQuery.preload('user').orderBy('created_at', 'desc')
      })
      .firstOrFail()

    return response.ok(book.serialize(bookSerialization))
  }

  /**
   * Modifier un livre (utilisateur qui l'a posté ou admin)
   *
   * Utilisé pour PUT et PATCH : tous les champs sont optionnels.
   */
  async update({ params, request, response, bouncer }: HttpContext) {
    // Vérification de l'existence du livre (404 sinon)
    const book = await Book.findOrFail(params.id)

    // Vérifie les permissions de l'utilisateur connecté (voir app/policies/book_policy.ts)
    if (await bouncer.with(BookPolicy).denies('update', book)) {
      return response.forbidden({
        message: "Vous n'avez pas posté ce livre. Vous n'avez pas le droit de le modifier",
      })
    }

    // Récupération et validation des données
    const { authorFirstname, authorLastname, ...data } =
      await request.validateUsing(bookUpdateValidator)

    // Mise à jour des champs du livre
    book.merge(data)

    // Si le prénom ou le nom de l'auteur change, on retrouve (ou crée) le bon auteur
    if (authorFirstname || authorLastname) {
      await book.load('author')
      const author = await Author.firstOrCreate({
        firstname: authorFirstname ?? book.author?.firstname,
        lastname: authorLastname ?? book.author?.lastname,
      })
      book.authorId = author.id
    }

    // Sauvegarde des modifications
    await book.save()

    await book.load('category')
    await book.load('author')
    await book.load('user')

    // Réponse 200 avec le livre modifié
    return response.ok(book.serialize(bookSerialization))
  }

  /**
   * Supprimer un livre (utilisateur qui l'a posté ou admin)
   *
   * Ses commentaires sont supprimés automatiquement (ON DELETE CASCADE dans la migration).
   */
  async destroy({ params, response, bouncer }: HttpContext) {
    const book = await Book.findOrFail(params.id)

    // Vérifie les permissions de l'utilisateur connecté
    if (await bouncer.with(BookPolicy).denies('delete', book)) {
      return response.forbidden({
        message: "Vous n'avez pas posté ce livre. Vous n'avez pas le droit de le supprimer",
      })
    }

    await book.delete()

    // Réponse 204 sans contenu
    return response.noContent()
  }
}
