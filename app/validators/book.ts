import vine from '@vinejs/vine'

/**
 * Extrait d'un livre : chemin relatif ("/extraits/livre.pdf") ou URL http(s) vers un fichier .pdf.
 * La regex refuse les liens dangereux comme "javascript:..." qui seraient affichés dans un <a href>.
 */
const pdfLink = () =>
  vine
    .string()
    .maxLength(255)
    .regex(/^(\/|https?:\/\/)\S+\.pdf$/i)

/**
 * Création d'un livre : tous les champs sont obligatoires, sauf l'image et l'extrait.
 * L'auteur est envoyé par son prénom et son nom : il est créé s'il n'existe pas encore.
 */
export const bookValidator = vine.create({
  title: vine.string().minLength(2).maxLength(255),
  // exists : la catégorie doit exister dans la table categories
  categoryId: vine.number().exists({ table: 'categories', column: 'id' }),
  // withoutDecimals : refuse 12.5 pages
  numberOfPage: vine.number().withoutDecimals().min(1),
  editor: vine.string().minLength(2).maxLength(255),
  // l'année d'édition ne peut pas être dans le futur
  year: vine.number().withoutDecimals().min(0).max(new Date().getFullYear()),
  description: vine.string().minLength(2),
  urlImage: vine.string().url().maxLength(255).nullable().optional(),
  urlPdf: pdfLink().nullable().optional(),
  authorFirstname: vine.string().minLength(2).maxLength(255),
  authorLastname: vine.string().minLength(2).maxLength(255),
})

/**
 * Modification d'un livre : mêmes règles, mais tous les champs sont optionnels
 * (PATCH permet de n'envoyer que les champs modifiés).
 */
export const bookUpdateValidator = vine.create({
  title: vine.string().minLength(2).maxLength(255).optional(),
  categoryId: vine.number().exists({ table: 'categories', column: 'id' }).optional(),
  numberOfPage: vine.number().withoutDecimals().min(1).optional(),
  editor: vine.string().minLength(2).maxLength(255).optional(),
  year: vine.number().withoutDecimals().min(0).max(new Date().getFullYear()).optional(),
  description: vine.string().minLength(2).optional(),
  urlImage: vine.string().url().maxLength(255).nullable().optional(),
  urlPdf: pdfLink().nullable().optional(),
  authorFirstname: vine.string().minLength(2).maxLength(255).optional(),
  authorLastname: vine.string().minLength(2).maxLength(255).optional(),
})

/**
 * Paramètres de la liste des livres (query string), par exemple :
 * GET /books?page=2&limit=10&sort=title&order=asc&categoryId=1&search=prince
 * Dans l'URL tout est du texte : vine.number() convertit "2" en 2.
 */
export const getBooksQueryValidator = vine.create({
  page: vine.number().min(1).optional(),
  limit: vine.number().min(1).max(100).optional(), // max 100 livres par page
  sort: vine.enum(['title', 'year', 'created_at']).optional(), // champ de tri autorisé
  order: vine.enum(['asc', 'desc']).optional(), // ordre de tri
  categoryId: vine.number().optional(), // livres d'une catégorie
  authorId: vine.number().optional(), // livres d'un auteur
  userId: vine.number().optional(), // livres postés par un utilisateur
  search: vine.string().trim().minLength(1).optional(), // recherche dans le titre et l'éditeur
})
