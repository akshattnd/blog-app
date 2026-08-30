"use client";

import { useQuery } from "@tanstack/react-query";
import { getPosts } from "@/service"

interface UsePostOptions {
    limit?: number;
    skip?: number;
    category?: string;
}

export function usePosts({
    limit = 10,
    skip = 0,
    category,
}: UsePostOptions = {}) {
    return useQuery({
        queryKey: ["posts", { limit, skip, category }],
        queryFn: () => getPosts({ limit, skip, category }),
    });
}