import vine from '@vinejs/vine'

/**
 * Règles communes pour l'email et le mot de passe
 */
const email = () => vine.string().email().maxLength(254)
const password = () => vine.string().minLength(8).maxLength(32)

/**
 * Inscription (POST /auth/signup).
 * Le champ role n'est volontairement pas accepté : un nouveau compte est toujours 'user'.
 */
export const signupValidator = vine.create({
  fullName: vine.string().minLength(2).maxLength(255).nullable().optional(), // pseudo
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})

/**
 * Connexion (POST /auth/login)
 */
export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
})

/**
 * Paramètres de la liste des utilisateurs, par exemple : GET /users?page=1&limit=10&search=mona
 */
export const getUsersQueryValidator = vine.create({
  page: vine.number().min(1).optional(),
  limit: vine.number().min(1).max(100).optional(),
  search: vine.string().trim().minLength(1).optional(), // recherche dans le pseudo
})
