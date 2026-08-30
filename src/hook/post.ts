import { getPosts } from "@/service"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPost, getPost } from "@/service";

export function usePost(id: string) {
  return useQuery({
    queryKey: ["post", id],
    queryFn: () => getPost(id),
    enabled: !!id,
    refetchOnMount: true,
    refetchOnWindowFocus: true
  });
}



export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
    },
  });
}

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
    refetchOnMount: true,
    refetchOnWindowFocus: true
  });
}