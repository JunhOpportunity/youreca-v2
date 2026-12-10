import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/user";
import { Search } from "../types/Search";

export function useUsers(keyword: string) {
  return useQuery<Search[]>({
    queryKey: ["users", "search", keyword],
    queryFn: () => getUsers(keyword),
    enabled: Boolean(keyword),
    staleTime: 1000 * 60,
  });
}
