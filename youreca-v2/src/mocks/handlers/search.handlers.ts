import { http, HttpResponse, passthrough } from "msw";
import { searchs } from "../data/searchs";
import { logMockRequest } from "../requestCounter";

export const searchHandlers = [
  http.get("/users/:keyword", ({ params }) => {
    logMockRequest("GET /users/:keyword");
    if (params.keyword !== "1") {
      return passthrough();
    }

    return HttpResponse.json(searchs, { status: 200 });
  }),
];
