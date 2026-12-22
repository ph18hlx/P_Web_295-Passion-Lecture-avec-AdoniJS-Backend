import vine from '@vinejs/vine'

/**
 * Création / modification d'une catégorie : le nom doit être unique
 */
export const categoryValidator = vine.create({
  name: vine.string().minLength(2).maxLength(255).unique({ table: 'categories', column: 'name' }),
})

/**
 * Paramètres de la liste des catégories, par exemple : GET /categories?search=man
 */
export const getCategoriesQueryValidator = vine.create({
  search: vine.string().trim().minLength(1).optional(),
})
