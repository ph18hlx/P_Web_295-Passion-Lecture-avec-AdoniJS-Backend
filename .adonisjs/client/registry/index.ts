/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'profile.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"logout"]],
    types: placeholder as Registry['profile.access_tokens.destroy']['types'],
  },
  'books.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books',
    tokens: [[0,"api"],[0,"v1"],[0,"books"]],
    types: placeholder as Registry['books.index']['types'],
  },
  'books.store': {
    methods: ["POST"],
    pattern: '/api/v1/books',
    tokens: [[0,"api"],[0,"v1"],[0,"books"]],
    types: placeholder as Registry['books.store']['types'],
  },
  'books.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.show']['types'],
  },
  'books.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.update']['types'],
  },
  'books.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.destroy']['types'],
  },
  'books.comments.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:book_id/comments',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"comments"]],
    types: placeholder as Registry['books.comments.index']['types'],
  },
  'books.comments.store': {
    methods: ["POST"],
    pattern: '/api/v1/books/:book_id/comments',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"comments"]],
    types: placeholder as Registry['books.comments.store']['types'],
  },
  'books.comments.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:book_id/comments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"comments"],[1,"id"]],
    types: placeholder as Registry['books.comments.show']['types'],
  },
  'books.comments.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/books/:book_id/comments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"comments"],[1,"id"]],
    types: placeholder as Registry['books.comments.update']['types'],
  },
  'books.comments.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/books/:book_id/comments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"book_id"],[0,"comments"],[1,"id"]],
    types: placeholder as Registry['books.comments.destroy']['types'],
  },
  'categories.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/categories',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"]],
    types: placeholder as Registry['categories.index']['types'],
  },
  'categories.store': {
    methods: ["POST"],
    pattern: '/api/v1/categories',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"]],
    types: placeholder as Registry['categories.store']['types'],
  },
  'categories.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/categories/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"],[1,"id"]],
    types: placeholder as Registry['categories.show']['types'],
  },
  'categories.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/categories/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"],[1,"id"]],
    types: placeholder as Registry['categories.update']['types'],
  },
  'categories.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/categories/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"],[1,"id"]],
    types: placeholder as Registry['categories.destroy']['types'],
  },
  'authors.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"]],
    types: placeholder as Registry['authors.index']['types'],
  },
  'authors.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.show']['types'],
  },
  'authors.books.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors/:author_id/books',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"author_id"],[0,"books"]],
    types: placeholder as Registry['authors.books.index']['types'],
  },
  'users.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users',
    tokens: [[0,"api"],[0,"v1"],[0,"users"]],
    types: placeholder as Registry['users.index']['types'],
  },
  'users.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['users.show']['types'],
  },
  'users.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['users.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
