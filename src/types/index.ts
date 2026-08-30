export interface Post {
  id: string;
  title: string;
  content: string;
  coverImage?: string | null;
  author: User;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}
export interface CreatePostInput {
  title: string;
  content: string;
  category: string;
  published:Boolean;
}
export interface User {
  id: string,
  email: string,
  name: string,
  image: string | null

}
export interface GetPostsParams {
  limit?: number;
  skip?: number;
  category?: string;
}
export interface Pagination {
  limit: number,
  skip: number,
  total: number,
  hasMore: boolean
}
export interface ApiResponse<T> {
  success: boolean,
  message: string,
  data?: T,
  pagination?: Pagination
  errors?: unknown
}
