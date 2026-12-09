import vine from '@vinejs/vine'

export const authorValidator = vine.create({
  firstname: vine.string().minLength(2).maxLength(255),
  lastname: vine.string().minLength(2).maxLength(255),
})
