import { loginView } from "../views/loginView.js";
import { registerView } from "../views/registerView.js";
import { adminView } from "../views/adminView.js";
import { tecnicoView } from "../views/tecnicoView.js";
import { clienteView } from "../views/clienteView.js";
import { deniedView } from "../views/deniedView.js";
import { authMiddleware } from "../middleware/authGuard.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { idleTimeout } from "../services/idleTimeout.js";
import { session } from "../utils/session.js";

// SPA Router: defines routes, views, and required roles
// Public routes: login, register, denied
// Protected routes: admin, tecnico, cliente dashboards
const routes = {
  "/": { view: loginView, role: null, public: true },
  "/login": { view: loginView, role: null, public: true },
  "/register": { view: registerView, role: null, public: true },
  "/denied": { view: deniedView, role: null, public: false },
  "/admin": { view: adminView, role: "admin", public: false },
  "/tecnico": { view: tecnicoView, role: "tecnico", public: false },
  "/cliente": { view: clienteView, role: "cliente", public: false },
};

async function router() {
  const app = document.getElementById("app");
  const path = window.location.hash.slice(1) || "/login";

  // Logout as special route
  if (path === "/logout") {
    session.clearUser();
    window.location.hash = "#/login";
    return;
  }

  const route = routes[path] ?? routes["/login"];

  // Public routes (login, register): if session exists, redirect to dashboard
  if (route.public && path !== "/") {
    const user = session.getUser();
    if (user) {
      roleMiddleware.redirectByRole(user);
      return;
    }
  }

  // Protected routes: check authentication first, then role
  if (!route.public) {
    if (!authMiddleware.isAuthenticated()) return;
    if (!roleMiddleware.hasRole(route.role)) return;
  }

  // Render view (supports sync and async views)
  app.innerHTML = await route.view();
}

// Listen for hash changes and initial load
window.addEventListener("hashchange", router);
window.addEventListener("load", () => {
  router();
  idleTimeout.start();
});
