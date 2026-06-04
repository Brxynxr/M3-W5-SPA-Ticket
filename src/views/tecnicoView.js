import { ticketService } from "../services/ticketService.js";
import { userService } from "../services/userService.js";
import { session } from "../utils/session.js";
import { navbar } from "../components/navbar.js";
import { modal } from "../components/modal.js";

export const tecnicoView = async () => {
  const user = session.getUser();
  const [tickets, clients] = await Promise.all([
    ticketService.getTicketsByUserId(user.id),
    userService.getClients(),
  ]);

  const estadoBadge = (estado) => {
    const map = {
      Solucionado: "bg-emerald-50 text-emerald-700 border-emerald-100",
      "En proceso": "bg-amber-50 text-amber-700 border-amber-100",
    };
    return map[estado] ?? "bg-blue-50 text-blue-700 border-blue-100";
  };

  const html = `
    ${navbar.render("tecnico", "Panel Técnico — Mis Tickets", user.nombre)}

    <div class="max-w-7xl mx-auto p-6 md:p-8 space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-800">Mis Asignaciones</h2>
          <p class="text-slate-500 text-sm mt-1">Gestión y reporte de avance en incidencias de soporte</p>
        </div>
        <button id="btn-open-modal" class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition duration-200 flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Crear Ticket
        </button>
      </div>

      <div class="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                <th class="p-4">Ticket</th>
                <th class="p-4">Tipo</th>
                <th class="p-4">Estado</th>
                <th class="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-sm text-slate-700">
              ${tickets
                .map(
                  (t) => `
                <tr class="hover:bg-slate-50/50 transition duration-150">
                  <td class="p-4 font-semibold text-slate-900">${t.nombre}</td>
                  <td class="p-4">
                    <span class="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 capitalize">${t.tipo}</span>
                  </td>
                  <td class="p-4">
                    <span class="px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center border ${estadoBadge(t.estado)}">${t.estado}</span>
                  </td>
                  <td class="p-4 text-right">
                    <button onclick="window.editTechTicket('${t.id}')" class="text-indigo-600 hover:text-indigo-800 font-semibold transition">Actualizar Estado</button>
                  </td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div id="modal-ticket" class="hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div class="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl border border-slate-100">
        <h3 id="modal-title" class="text-2xl font-bold text-slate-800 mb-6">Nuevo Ticket</h3>
        <form id="ticket-form" class="space-y-4">
          <input type="hidden" id="ticket-id">
          <div>
            <label class="block text-sm font-semibold text-slate-600">Nombre</label>
            <input type="text" id="ticket-nombre" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition" required>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Tipo</label>
            <select id="ticket-tipo" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition">
              <option value="incidente">Incidente</option>
              <option value="requerimiento">Requerimiento</option>
              <option value="soporte">Soporte</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Descripción</label>
            <textarea id="ticket-desc" rows="3" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition" required></textarea>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Cliente Solicitante</label>
            <select id="ticket-cliente" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition" required>
              <option value="">Seleccione un cliente</option>
              ${clients.map((c) => `<option value="${c.id}">${c.nombre}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Técnico Responsable</label>
            <input type="text" value="${user.nombre}" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full bg-slate-50 text-slate-500 cursor-not-allowed" disabled>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Estado</label>
            <select id="ticket-estado" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition">
              <option value="Asignado">Asignado</option>
              <option value="En proceso">En proceso</option>
              <option value="Solucionado">Solucionado</option>
            </select>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-6">
            <button type="button" id="btn-close-modal" class="px-5 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold rounded-lg transition">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition shadow-md">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  `;

  setTimeout(() => {
    const form = document.getElementById("ticket-form");

    document.getElementById("btn-open-modal").onclick = () =>
      modal.open("Nuevo Ticket");
    modal.bindClose();

    form.onsubmit = async (e) => {
      e.preventDefault();
      try {
        const nombre = document.getElementById("ticket-nombre").value.trim();
        const descripcion = document.getElementById("ticket-desc").value.trim();

        if (!nombre || !descripcion) {
          alert("El nombre y descripción son obligatorios");
          return;
        }

        const id = document.getElementById("ticket-id").value;
        const data = {
          nombre,
          tipo: document.getElementById("ticket-tipo").value,
          descripcion,
          tecnicoId: user.id, // Auto-asignado al técnico
          estado: document.getElementById("ticket-estado").value,
          clienteId: document.getElementById("ticket-cliente").value,
        };

        if (id) await ticketService.updateTicket(id, data);
        else await ticketService.createTicket(data);

        modal.close();
        window.location.hash = "#/tecnico";
      } catch (error) {
        alert("Error al guardar: " + error.message);
      }
    };

    window.editTechTicket = async (id) => {
      try {
        const tickets = await ticketService.getTicketsByUserId(user.id);
        const t = tickets.find((item) => item.id === id);

        modal.fill(t, [
          { id: "ticket-estado", value: t.estado },
          { id: "ticket-cliente", value: t.clienteId },
        ]);

        document.getElementById("modal-title").innerText = "Actualizar Ticket";
        document.getElementById("modal-ticket").classList.remove("hidden");
      } catch (error) {
        alert("Error al abrir ticket: " + error.message);
      }
    };

    navbar.bindLogout();
  }, 0);

  return html;
};
