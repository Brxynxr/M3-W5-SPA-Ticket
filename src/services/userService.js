import { httpClient } from "./httpClients.js";

export const userService = {
  // Retorna solo los usuarios con rol 'cliente'
  async getClients() {
    try {
      const [users, roles] = await Promise.all([
        httpClient.authGet("/users"),
        httpClient.authGet("/roles"),
      ]);

      const clienteRole = roles.find((r) => r.nombre === "cliente");
      return users.filter((u) => u.rolId === clienteRole.id);
    } catch (error) {
      console.error("Error fetching clients:", error);
      return [];
    }
  },
};
