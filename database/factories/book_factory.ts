import Book from '#models/book'
import Factory from '@adonisjs/lucid/factories'

/**
 * Livre fictif. La catégorie, l'auteur et l'utilisateur sont ajoutés
 * par le seeder avec BookFactory.merge({ ... }).
 */
export const BookFactory = Factory.define(Book, async ({ faker }) => {
  return {
    title: faker.book.title(),
    numberOfPage: faker.number.int({ min: 50, max: 1000 }),
    editor: faker.company.name(),
    year: faker.number.int({ min: 1800, max: new Date().getFullYear() }),
    description: faker.lorem.paragraph(),
    urlImage: faker.image.url(),
    // Lien relatif vers un pdf servi par le frontend (dossier public/extraits)
    urlPdf: '/extraits/extrait.pdf',
  }
}).build()
