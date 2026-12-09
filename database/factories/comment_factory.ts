import factory from '@adonisjs/lucid/factories'
import Comment from '#models/comment'

export const CommentFactory = factory
  .define(Comment, async ({ faker }) => {
    return {
      comments: faker.lorem.paragraph(),
      rating: faker.number.int({ min: 1, max: 5 }),
    }
  })
  .build()
