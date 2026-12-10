import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateReviewRequest } from "../types/Review";
import { createReview, getReviews } from "../api/reviews";

const reviewsQueryKey = (targetUserId: string) => ["reviews", targetUserId];

export function useReviews(targetUserId: string) {
  return useQuery({
    queryKey: reviewsQueryKey(targetUserId),
    queryFn: () => getReviews(targetUserId),
    staleTime: 1000 * 60,
  });
}

export function useCreateReview(targetUserId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateReviewRequest) => createReview(targetUserId, data),
    onSuccess: () => queryClient.invalidateQueries({
      queryKey: reviewsQueryKey(targetUserId),
      exact: true,
    }),
  });
}
