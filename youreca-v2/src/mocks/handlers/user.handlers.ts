import { http, HttpResponse } from "msw";
import { users } from "../data/users";

export const userHandlers = [
  http.get("/users/me", () => {
    return HttpResponse.json(users[0]);
  }),
  http.get("/user/:userId", ({ params }) => {
    const user = users.find((item) => item.id === params.userId);

    if (!user) {
      return HttpResponse.json(
        { message: "사용자를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return HttpResponse.json(user);
  }),
];
