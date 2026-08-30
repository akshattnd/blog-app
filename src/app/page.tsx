"use client";

import { useState } from "react";

import PostList from "@/components/post/PostList";
import CreatePostDialog from "@/components/post/CreatePostDialog";

import {

  usePosts, useCreatePost
} from "@/hook/post";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { authClient } from "@/lib/auth-client";

const LIMIT = 10;

export default function PostsPage() {
  // -------------------------
  // Pagination state
  // -------------------------
  const [page, setPage] = useState(1);

  const skip = (page - 1) * LIMIT;

  // -------------------------
  // Create post state
  // -------------------------
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  // -------------------------
  // Auth
  // -------------------------
  const { data: session } = authClient.useSession();

  // -------------------------
  // Fetch posts
  // -------------------------
  const {
    data,
    isLoading,
    error,
    refetch,
  } = usePosts({
    limit: LIMIT,
    skip,
  });

  // -------------------------
  // Create post mutation
  // -------------------------
  const {
    mutate: createPost,
    isPending: isCreating,
    error: createError,
  } = useCreatePost();

  // -------------------------
  // Create post handler
  // -------------------------
  const handleCreatePost = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    createPost(
      {
        title,
        content,
        category,
        published: true,
      },
      {
        onSuccess: () => {
          // Reset form state
          setTitle("");
          setContent("");
          setCategory("");

          // Close dialog
          setOpen(false);

          // Fetch latest posts
          refetch();
        },
      }
    );
  };

  // -------------------------
  // Loading / Error
  // -------------------------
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

  // -------------------------
  // Response data
  // -------------------------
  const posts = data?.data ?? [];
  const pagination = data?.pagination;

  const totalPages = pagination
    ? Math.ceil(
      pagination.total / pagination.limit
    )
    : 0;
  console.log(data?.pagination)
  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-2xl font-bold">
            Posts
          </h1>

          <p>
            Discover recent posts in community
          </p>
        </div>

        {session && (
          <CreatePostDialog
            open={open}
            onOpenChange={setOpen}
            title={title}
            setTitle={setTitle}
            content={content}
            setContent={setContent}
            category={category}
            setCategory={setCategory}
            isPending={isCreating}
            error={createError}
            onSubmit={handleCreatePost}
          />
        )}
      </div>

      {/* Posts */}
      <PostList posts={posts} />

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination className="mt-8">
          <PaginationContent>
            {/* Previous */}
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();

                  if (page > 1) {
                    setPage((prev) => prev - 1);
                  }
                }}
                className={
                  page === 1
                    ? "pointer-events-none opacity-50"
                    : ""
                }
              />
            </PaginationItem>

            {/* Pages */}
            {Array.from(
              { length: totalPages },
              (_, index) => {
                const pageNumber = index + 1;

                return (
                  <PaginationItem key={pageNumber}>
                    <PaginationLink
                      href="#"
                      isActive={page === pageNumber}
                      onClick={(e) => {
                        e.preventDefault();
                        setPage(pageNumber);
                      }}
                    >
                      {pageNumber}
                    </PaginationLink>
                  </PaginationItem>
                );
              }
            )}

            {/* Next */}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();

                  if (pagination?.hasMore) {
                    setPage((prev) => prev + 1);
                  }
                }}
                className={
                  !pagination?.hasMore
                    ? "pointer-events-none opacity-50"
                    : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </main>
  );
}