import { ticketService } from "../services/ticketService.js";
import { session } from "../utils/session.js";
import { navbar } from "../components/navbar.js";
import { modal } from "../components/modal.js";

export const clienteView = async () => {
  const user = session.getUser();
  const [tickets, technicians] = await Promise.all([
    ticketService.getTicketsByUserId(user.id),
    ticketService.getTechnicians(),
  ]);

  const getTechName = (id) =>
    technicians.find((t) => t.id === id)?.nombre ?? null;

  const estadoBadge = (estado) => {
    const map = {
      Solucionado: "bg-emerald-50 text-emerald-700 border-emerald-100",
      "En proceso": "bg-amber-50 text-amber-700 border-amber-100",
    };
    return map[estado] ?? "bg-blue-50 text-blue-700 border-blue-100";
  };

  const html = `
    ${navbar.render("cliente", "Mi Soporte — Cliente", user.nombre)}

    <div class="max-w-7xl mx-auto p-6 md:p-8 space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-800">Mis Reportes</h2>
          <p class="text-slate-500 text-sm mt-1">Historial y estado de tus solicitudes de soporte técnico</p>
        </div>
        <button id="btn-open-modal" class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition duration-200 flex items-center gap-2">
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
                <th class="p-4">Técnico</th>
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
                  <td class="p-4 text-slate-600">
                    ${
                      getTechName(t.tecnicoId)
                        ? getTechName(t.tecnicoId)
                        : '<span class="text-slate-400 italic">Esperando asignación...</span>'
                    }
                  </td>
                  <td class="p-4">
                    <span class="px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center border ${estadoBadge(t.estado)}">${t.estado}</span>
                  </td>
                  <td class="p-4 text-right">
                    <button onclick="window.editClientTicket('${t.id}')" class="text-emerald-600 hover:text-emerald-800 font-semibold transition">Editar</button>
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
            <label class="block text-sm font-semibold text-slate-600">Nombre del Problema</label>
            <input type="text" id="ticket-nombre" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition" required>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Tipo</label>
            <select id="ticket-tipo" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition">
              <option value="incidente">Incidente</option>
              <option value="requerimiento">Requerimiento</option>
              <option value="soporte">Soporte</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-600">Descripción detallada</label>
            <textarea id="ticket-desc" rows="3" class="mt-1.5 rounded-lg border border-slate-200 outline-none px-3.5 py-2 w-full focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition" required></textarea>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-6">
            <button type="button" id="btn-close-modal" class="px-5 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold rounded-lg transition">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition shadow-md">Enviar</button>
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
          tecnicoId: null, // Cliente no puede asignar técnico
          estado: "Abierto",
          clienteId: user.id,
        };

        if (id) await ticketService.updateTicket(id, data);
        else await ticketService.createTicket(data);

        modal.close();
        window.location.hash = "#/cliente";
      } catch (error) {
        alert("Error al guardar: " + error.message);
      }
    };

    // REGLA: cliente solo puede editar si no tiene técnico asignado
    window.editClientTicket = async (id) => {
      try {
        const tickets = await ticketService.getTicketsByUserId(user.id);
        const t = tickets.find((item) => item.id === id);

        // Solo editable si: sin técnico O estado es Solucionado
        if (t.tecnicoId !== null && t.estado !== "Solucionado") {
          alert("No puedes editar este ticket porque ya está asignado.");
          return;
        }

        modal.fill(t);
        document.getElementById("modal-title").innerText = "Editar Ticket";
        document.getElementById("modal-ticket").classList.remove("hidden");
      } catch (error) {
        alert("Error al abrir ticket: " + error.message);
      }
    };

    navbar.bindLogout();
  }, 0);

  return html;
};
