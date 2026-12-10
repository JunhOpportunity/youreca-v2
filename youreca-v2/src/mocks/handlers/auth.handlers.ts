import { http, HttpResponse } from "msw";
import { users } from "../data/users";
import { logMockRequest } from "../requestCounter";

type LoginRequest = {
  email: string;
  password: string;
};

export const authHandlers = [
  http.post("/auth/login", async ({ request }) => {
    logMockRequest("POST /auth/login");
    const body = (await request.json()) as LoginRequest;

    if (
      body.email !== "test@test.com" ||
      body.password !== "12345678"
    ) {
      return HttpResponse.json(
        {
          message: "이메일 또는 비밀번호가 올바르지 않습니다.",
        },
        { status: 401 }
      );
    }

    return HttpResponse.json(users[0]);
  }),

  http.post("/auth/signup", async ({ request }) => {
    logMockRequest("POST /auth/signup");
    const body = await request.json();

    return HttpResponse.json(users[0], { status: 201 });
  }),

  http.post("/auth/logout", () => {
    logMockRequest("POST /auth/logout");
    return new HttpResponse(null, { status: 204 });
  }),
];
