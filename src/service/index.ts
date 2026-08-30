import { Post, ApiResponse, GetPostsParams,  } from "@/types";
export async function getPosts({
  limit = 10,
  skip = 0,
  category,
}: GetPostsParams = {}): Promise<ApiResponse<Post[]>> {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  if (category) {
    params.set("category", category);
  }

  const response = await fetch(`/api/post?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
}


export async function getPost(
  id: string
): Promise<ApiResponse<Post>> {
  const response = await fetch(`/api/post/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }

  return response.json();
}