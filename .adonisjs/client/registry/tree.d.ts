/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
  }
  books: {
    index: typeof routes['books.index']
    store: typeof routes['books.store']
    show: typeof routes['books.show']
    update: typeof routes['books.update']
    destroy: typeof routes['books.destroy']
    comments: {
      index: typeof routes['books.comments.index']
      store: typeof routes['books.comments.store']
      show: typeof routes['books.comments.show']
      update: typeof routes['books.comments.update']
      destroy: typeof routes['books.comments.destroy']
    }
  }
  categories: {
    index: typeof routes['categories.index']
    store: typeof routes['categories.store']
    show: typeof routes['categories.show']
    update: typeof routes['categories.update']
    destroy: typeof routes['categories.destroy']
  }
  authors: {
    index: typeof routes['authors.index']
    show: typeof routes['authors.show']
    books: {
      index: typeof routes['authors.books.index']
    }
  }
  users: {
    index: typeof routes['users.index']
    show: typeof routes['users.show']
    destroy: typeof routes['users.destroy']
  }
}
