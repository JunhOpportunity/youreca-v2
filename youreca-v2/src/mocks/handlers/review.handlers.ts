import { http, HttpResponse } from "msw";
import { reviews } from "../data/reviews";

export const reviewHandlers = [
  http.get("/reviews/:userId", ({ params }) => {
    const userId = String(params.userId);

    const userReviews = reviews.filter(
      (review) => review.targetUserId === userId
    );

    return HttpResponse.json(userReviews);
  }),
];