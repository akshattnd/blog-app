import PostCard from "./PostCard";
import { Post } from "@/types";
interface PostListProps {
  posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="flex min-h-75 items-center justify-center rounded-xl border border-dashed">
        <p className="text-sm text-muted-foreground">
          No posts found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}