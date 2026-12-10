import { http, HttpResponse } from "msw";
import { reviews } from "../data/reviews";
import { logMockRequest } from "../requestCounter";

export const reviewHandlers = [
  http.get("/reviews/:userId", ({ params }) => {
    logMockRequest("GET /reviews/:userId");
    const userId = String(params.userId);

    const userReviews = reviews.filter(
      (review) => review.targetUserId === userId
    );

    return HttpResponse.json(userReviews);
  }),
];