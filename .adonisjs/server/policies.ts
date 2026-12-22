export const policies = {
  BookPolicy: () => import('#policies/book_policy'),
  CategoryPolicy: () => import('#policies/category_policy'),
  CommentPolicy: () => import('#policies/comment_policy'),
  UserPolicy: () => import('#policies/user_policy'),
}

