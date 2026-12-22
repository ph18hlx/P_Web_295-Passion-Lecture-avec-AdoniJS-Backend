import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.store': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.index': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'books.comments.store': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'books.comments.show': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'books.comments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'books.comments.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'categories.index': { paramsTuple?: []; params?: {} }
    'categories.store': { paramsTuple?: []; params?: {} }
    'categories.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.books.index': { paramsTuple: [ParamValue]; params: {'author_id': ParamValue} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.index': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'books.comments.show': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'categories.index': { paramsTuple?: []; params?: {} }
    'categories.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.books.index': { paramsTuple: [ParamValue]; params: {'author_id': ParamValue} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.index': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'books.comments.show': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'categories.index': { paramsTuple?: []; params?: {} }
    'categories.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.books.index': { paramsTuple: [ParamValue]; params: {'author_id': ParamValue} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'books.store': { paramsTuple?: []; params?: {} }
    'books.comments.store': { paramsTuple: [ParamValue]; params: {'book_id': ParamValue} }
    'categories.store': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'books.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'book_id': ParamValue,'id': ParamValue} }
    'categories.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}