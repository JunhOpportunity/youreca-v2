import { http, HttpResponse } from "msw";
import { searchs } from "../data/searchs";

export const searchHandlers = [
  http.get("/users/1", () => {
    return HttpResponse.json(searchs, { status: 200 });
  }),
];