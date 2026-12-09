import Book from '#models/book'
import User from '#models/user'
import { CommentFactory } from '#database/factories/comment_factory'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class CommentSeeder extends BaseSeeder {
  async run() {
    const books = await Book.all()
    const users = await User.all()

    const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)]

    // Crée 20 commentaires répartis sur les livres
    for (let i = 0; i < 20; i++) {
      await CommentFactory.merge({
        bookId: pick(books).id,
        userId: pick(users).id,
      }).create()
    }
  }
}
