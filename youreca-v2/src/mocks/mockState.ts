import { users } from "./data/users";
import { reviews } from "./data/reviews";
import { experiences } from "./data/experiences";

export const mockState = {
  users: [...users],
  reviews: [...reviews],
  experiences: [...experiences],
  currentUserId: "1",
};