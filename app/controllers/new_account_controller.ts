import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import UserTransformer from '#transformers/user_transformer'

export default class NewAccountController {
  /**
   * Inscription : créer un compte puis un token OAT (POST /auth/signup)
   *
   * L'utilisateur est directement connecté après son inscription.
   */
  async store({ request, serialize }: HttpContext) {
    // Validation des données ; le champ role n'est pas dans le validateur,
    // donc un client ne peut pas se créer un compte admin
    const { fullName, email, password } = await request.validateUsing(signupValidator)

    // Création de l'utilisateur : role prend la valeur par défaut 'user' (voir la migration)
    // et le mot de passe est haché automatiquement (withAuthFinder)
    const user = await User.create({ fullName, email, password })

    // Génération d'un token OAT
    const token = await User.accessTokens.create(user)

    // Retourne les infos de l'utilisateur (sans le mot de passe) et le token
    return serialize({
      user: UserTransformer.transform(user),
      token: token.value!.release(),
    })
  }
}
