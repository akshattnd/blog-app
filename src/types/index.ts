export interface Post {
  id: string;
  title: string;
  content: string;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export  interface GetPostsParams {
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
