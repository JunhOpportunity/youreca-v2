import { userHandlers } from "./handlers/user.handlers";
import { searchHandlers } from "./handlers/search.handlers";
import { reviewHandlers } from "./handlers/review.handlers";
import { authHandlers } from "./handlers/auth.handlers";
import { profileHandlers } from "./handlers/profile.handlers";
import { experienceHandlers } from "./handlers/experience.handlers";

export const handlers = [
  ...userHandlers,
  ...searchHandlers,
  ...reviewHandlers,
  ...authHandlers,
  ...profileHandlers,
  ...experienceHandlers,
];