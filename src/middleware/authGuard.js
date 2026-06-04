import { session } from "../utils/session.js";

// Single responsibility: verify user authentication
// No role checking here — that's handled by roleMiddleware

export const authMiddleware = {
  isAuthenticated() {
    const user = session.getUser();
    if (!user) {
      window.location.hash = "#/login";
      return false;
    }
    return true;
  },
};
