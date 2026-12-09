import Book from '#models/book'
import Factory from '@adonisjs/lucid/factories'

export const BookFactory = Factory.define(Book, async ({ faker }) => {
  return {
    title: faker.book.title(),
    // les catégories gérées par le frontend
    categorie: faker.helpers.arrayElement(['Roman', 'Bande dessinée', 'Manga', 'Science-fiction']),
    numberOfPage: faker.number.int({ min: 50, max: 1000 }),
    editor: faker.company.name(),
    year: faker.number.int({ min: 1500, max: 2026 }),
    description: faker.lorem.paragraph(),
    urlImage: faker.image.url(),
    urlPdf: faker.internet.url(),
  }
}).build()
