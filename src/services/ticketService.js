import { httpClient } from "./httpClients.js";

export const ticketService = {
  // Todos los tickets — solo admin
  async getAllTickets() {
    return await httpClient.dataGet("/tickets");
  },

  // Tickets filtrados por clienteId o tecnicoId
  async getTicketsByUserId(userId) {
    const all = await httpClient.dataGet("/tickets");
    const id = String(userId);
    return all.filter(
      (t) => String(t.clienteId) === id || String(t.tecnicoId) === id,
    );
  },

  // Lista de técnicos para los dropdowns
  async getTechnicians() {
    return await httpClient.dataGet("/tecnicos");
  },

  async createTicket(data) {
    return await httpClient.dataPost("/tickets", data);
  },

  async updateTicket(id, data) {
    return await httpClient.dataPatch(`/tickets/${id}`, data);
  },

  // Only admin can delete
  async deleteTicket(id) {
    return await httpClient.dataDelete(`/tickets/${id}`);
  },
};
