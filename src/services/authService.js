import { httpClient } from "./httpClients.js";
import { session } from "../utils/session.js";

export const authService = {
  async login(username, password) {
    try {
      // Buscamos el usuario por username en el servidor de auth
      const users = await httpClient.authGet(`/users?username=${username}`);

      if (users.length === 0) {
        return { success: false, message: "Credenciales incorrectas" };
      }

      const user = users[0];

      if (user.password !== password) {
        return { success: false, message: "Credenciales incorrectas" };
      }

      // Obtenemos el nombre del rol usando el rolId del usuario
      const role = await httpClient.authGet(`/roles/${user.rolId}`);

      const sessionUser = {
        id: user.id,
        nombre: user.nombre,
        role: role.nombre,
      };

      session.saveUser(sessionUser);
      return { success: true, user: sessionUser };
    } catch (error) {
      throw new Error("Error de conexión con el servidor de autenticación");
    }
  },

  async register(userData) {
    try {
      // Buscamos el id del rol 'cliente' dinámicamente
      const roles = await httpClient.authGet("/roles");
      const clienteRole = roles.find((r) => r.nombre === "cliente");

      if (!clienteRole) {
        throw new Error("No se encontró el rol de cliente en el servidor");
      }

      const newUser = { ...userData, rolId: clienteRole.id };
      const created = await httpClient.authPost("/users", newUser);
      return { success: true, user: created };
    } catch (error) {
      throw new Error("Error al crear la cuenta. Inténtalo más tarde.");
    }
  },

  logout() {
    session.clearUser();
    window.location.hash = "#/login";
  },
};
