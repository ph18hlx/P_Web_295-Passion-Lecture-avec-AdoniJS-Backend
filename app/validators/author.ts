import vine from '@vinejs/vine'

/**
 * Prénom et nom d'un auteur
 */
export const authorValidator = vine.create({
  firstname: vine.string().minLength(2).maxLength(255),
  lastname: vine.string().minLength(2).maxLength(255),
})

/**
 * Paramètres de la liste des auteurs, par exemple : GET /authors?search=hugo
 */
export const getAuthorsQueryValidator = vine.create({
  search: vine.string().trim().minLength(1).optional(), // recherche dans le prénom et le nom
})
