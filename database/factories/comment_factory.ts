import factory from '@adonisjs/lucid/factories'
import Comment from '#models/comment'

/**
 * Commentaire fictif. Le livre et l'utilisateur sont ajoutés
 * par le seeder avec CommentFactory.merge({ ... }).
 */
export const CommentFactory = factory
  .define(Comment, async ({ faker }) => {
    return {
      content: faker.lorem.paragraph(),
      rating: faker.number.int({ min: 0, max: 5 }), // note entière de 0 à 5
    }
  })
  .build()
