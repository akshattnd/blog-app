"use client";

import PostList from "@/components/post/PostList";
import { usePosts } from "@/hook/usePost";

export default function PostsPage() {
  const {
    data,
    isLoading,
    error,
  } = usePosts({
    limit: 10,
    skip: 0,
  });
  console.log(data?.pagination)
  if (isLoading) {
    return <div>Loading posts...</div>;
  }

  if (error) {
    return (
      <div>
        Failed to load posts: {error.message}
      </div>
    );
  }
  // console.log(data?.data)
  return (
    <main className="container mx-auto px-4 py-8">
      {data?.data && <PostList posts={data.data} />}
    </main>
  );
}