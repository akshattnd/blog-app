
import { useQuery } from "@tanstack/react-query";
import { getPost } from "@/service";

export function usePost(id: string) {
  return useQuery({
    queryKey: ["post", id],
    queryFn: () => getPost(id),
    enabled: !!id,
  });
}