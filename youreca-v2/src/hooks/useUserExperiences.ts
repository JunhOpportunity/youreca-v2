import { useQuery } from "@tanstack/react-query";
import { getUserExperiences } from "../api/user";

export function useUserExperiences(userId: string) {
  return useQuery({
    queryKey: ["user", userId, "experiences"],
    queryFn: () => getUserExperiences(userId),
    staleTime: 1000 * 60,
  });
}
