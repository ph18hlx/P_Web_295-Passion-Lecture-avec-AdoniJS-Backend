import vine from '@vinejs/vine'

export const commentValidator = vine.create({
  // 0 = "Pas terminé" ... 5 = "Coup de coeur"
  rating: vine.number().min(0).max(5),
  comments: vine.string().minLength(1).maxLength(2000),
})
