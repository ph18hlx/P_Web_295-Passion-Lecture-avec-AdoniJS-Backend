import vine from '@vinejs/vine'

/**
 * Création d'un livre : tous les champs obligatoires.
 * L'auteur est envoyé par son prénom/nom, il est créé s'il n'existe pas encore.
 */
export const bookValidator = vine.create({
  title: vine.string().minLength(2).maxLength(255),
  categorie: vine.string().minLength(2).maxLength(255),
  numberOfPage: vine.number().min(1),
  editor: vine.string().minLength(2).maxLength(255),
  year: vine.number().min(1),
  description: vine.string().minLength(2),
  urlImage: vine.string().url().nullable().optional(),
  urlPdf: vine.string().url().nullable().optional(),
  authorFirstname: vine.string().minLength(2).maxLength(255),
  authorLastname: vine.string().minLength(2).maxLength(255),
})

/**
 * Modification d'un livre : tous les champs sont optionnels.
 */
export const bookUpdateValidator = vine.create({
  title: vine.string().minLength(2).maxLength(255).optional(),
  categorie: vine.string().minLength(2).maxLength(255).optional(),
  numberOfPage: vine.number().min(1).optional(),
  editor: vine.string().minLength(2).maxLength(255).optional(),
  year: vine.number().min(1).optional(),
  description: vine.string().minLength(2).optional(),
  urlImage: vine.string().url().nullable().optional(),
  urlPdf: vine.string().url().nullable().optional(),
  authorFirstname: vine.string().minLength(2).maxLength(255).optional(),
  authorLastname: vine.string().minLength(2).maxLength(255).optional(),
})
