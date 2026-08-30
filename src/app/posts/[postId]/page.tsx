"use client";

import { useParams } from "next/navigation";

import PostDetail from "@/components/post/PostDetails";
import { usePost } from "@/hook/usePost";
import { authClient } from "@/lib/auth-client";

export default function PostPage() {
 
  const params = useParams();

  const id = params.postId as string;

  const {
    data,
    isLoading,
    error,
  } = usePost(id);
  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div>Loading post...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div>
          Failed to load post: {error.message}
        </div>
      </main>
    );
  }

  const post = data?.data;

  console.log(data)
  if (!post) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div>Post not found.</div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <PostDetail post={post} />
    </main>
  );
} 