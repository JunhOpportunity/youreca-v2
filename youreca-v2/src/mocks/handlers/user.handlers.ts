import { http, HttpResponse } from "msw";
import { users } from "../data/users";
import { searchs } from "../data/searchs";

export const userHandlers = [
  http.get("/users/me", () => {
    return HttpResponse.json(users[0]);
  }),
  http.get("/user/1", () => {
    return HttpResponse.json(users[0]);
  }),
];