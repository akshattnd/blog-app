import Image from "next/image";
import type { Post } from "@/types";

interface PostDetailProps {
  post: Post;
}

export default function PostDetail({ post }: PostDetailProps) {
  return (
    <article className="mx-auto max-w-4xl">
      {/* Image */}
      {post.coverImage && (
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Title */}
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {post.title}
      </h1>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3 border-b pb-6">
        {post.author.image ? (
          <Image
            src={post.author.image}
            alt={post.author.name}
            width={44}
            height={44}
            className="rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted font-semibold">
            {post.author.name.charAt(0).toUpperCase()}
          </div>
        )}

        <div>
          <p className="font-medium">{post.author.name}</p>

          <p className="text-sm text-muted-foreground">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mt-8 whitespace-pre-wrap text-lg leading-8">
        {post.content}
      </div>
    </article>
  );
}