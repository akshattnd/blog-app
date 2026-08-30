"use client";

import { useState } from "react";

import PostList from "@/components/post/PostList";
import { usePosts } from "@/hook/usePosts";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const LIMIT = 10;

export default function PostsPage() {
  const [page, setPage] = useState(1);

  const skip = (page - 1) * LIMIT;

  const {
    data,
    isLoading,
    error,
  } = usePosts({
    limit: LIMIT,
    skip,
  });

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

  const posts = data?.data ?? [];
  const pagination = data?.pagination;

  const totalPages = pagination
    ? Math.ceil(pagination.total / pagination.limit)
    : 0;

  return (
    <main className="container mx-auto px-4 py-8">
      <PostList posts={posts} />

      {totalPages > 1 && (
        <Pagination className="mt-8">
          <PaginationContent>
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

            {Array.from({ length: totalPages }, (_, index) => {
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
            })}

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