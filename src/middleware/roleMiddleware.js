import { session } from "../utils/session.js";

// Responsabilidad única: verificar si el usuario tiene el rol requerido
// Se ejecuta DESPUÉS de authMiddleware — asume que ya hay sesión

export const roleMiddleware = {
  hasRole(requiredRole) {
    const user = session.getUser();

    // Si no se requiere un rol específico, cualquier usuario logueado puede pasar
    if (!requiredRole) return true;

    // Admin tiene acceso total al sistema
    if (user.role === "admin") return true;

    // Verificamos si el rol del usuario coincide con el requerido
    if (user.role === requiredRole) return true;

    // Sin permiso: mostramos vista de acceso denegado
    window.location.hash = "#/denied";
    return false;
  },

  // Redirect to correct view based on user role
  redirectByRole(user) {
    if (user.role === "admin") window.location.hash = "#/admin";
    else if (user.role === "tecnico") window.location.hash = "#/tecnico";
    else window.location.hash = "#/cliente";
  },
};
