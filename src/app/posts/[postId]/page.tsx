"use client";

import { useParams } from "next/navigation";

import PostDetail from "@/components/post/PostDetails";
import { usePost } from "@/hook/post";
import { authClient } from "@/lib/auth-client";

export default function PostPage() {
  const { data: session } = authClient.useSession()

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

  if (!session) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div>Login to view Post.</div>
      </main>
    );
  }


  const post = data?.data;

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