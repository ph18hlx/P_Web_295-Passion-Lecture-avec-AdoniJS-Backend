import vine from '@vinejs/vine'

/**
 * Appréciation et commentaire d'un livre
 */
export const commentValidator = vine.create({
  // Note entière parmi {0, 1, 2, 3, 4, 5} (withoutDecimals refuse 2.5)
  rating: vine.number().withoutDecimals().min(0).max(5),
  content: vine.string().minLength(1).maxLength(2000),
})
