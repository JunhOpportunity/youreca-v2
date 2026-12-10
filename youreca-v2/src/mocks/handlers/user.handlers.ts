import { http, HttpResponse } from "msw";
import { mockState } from "../mockState";
import { logMockRequest } from "../requestCounter";

export const userHandlers = [
  http.get("/users/me", () => {
    logMockRequest("GET /users/me");
    const user = mockState.users.find((item) => item.id === mockState.currentUserId);
    return user ? HttpResponse.json(user) : new HttpResponse(null, { status: 404 });
  }),
  http.get("/user/:userId", ({ params }) => {
    logMockRequest("GET /user/:userId");
    const user = mockState.users.find((item) => item.id === params.userId);

    if (!user) {
      return HttpResponse.json(
        { message: "사용자를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return HttpResponse.json(user);
  }),
];
