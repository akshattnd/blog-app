import { Post } from "@/types";
import Link from "next/link";



interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group rounded-xl border bg-card p-5 transition-shadow hover:shadow-md">
      <div className="space-y-3">
        <h2 className="line-clamp-2 text-xl font-semibold tracking-tight">
          {post.title}
        </h2>

        <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
          {post.content}
        </p>

        <div className="flex items-center justify-between pt-2">
          <time
            dateTime={post.createdAt}
            className="text-xs text-muted-foreground"
          >
            {new Date(post.createdAt).toLocaleDateString()}
          </time>

          <Link
            href={`/posts/${post.id}`}
            className="text-sm font-medium hover:underline"
          >
            Read more →
          </Link>
        </div>
      </div>
    </article>
  );
}