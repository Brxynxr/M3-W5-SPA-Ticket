// Componente reutilizable de modal
// Antes estaba copiado 3 veces (admin, tecnico, cliente)
// Ahora existe en un solo lugar

export const modal = {
  // Abre el modal y limpia el formulario
  open(titleText = "Nuevo Ticket") {
    document.getElementById("ticket-id").value = "";
    document.getElementById("ticket-form").reset();
    document.getElementById("modal-title").innerText = titleText;
    document.getElementById("modal-ticket").classList.remove("hidden");
  },

  // Cierra el modal
  close() {
    document.getElementById("modal-ticket").classList.add("hidden");
  },

  // Rellena el formulario con datos de un ticket existente (para editar)
  fill(ticket, fields = []) {
    document.getElementById("ticket-id").value = ticket.id;
    document.getElementById("ticket-nombre").value = ticket.nombre;
    document.getElementById("ticket-tipo").value = ticket.tipo;
    document.getElementById("ticket-desc").value = ticket.descripcion;

    // Campos opcionales según el rol
    fields.forEach(({ id, value }) => {
      const el = document.getElementById(id);
      if (el) el.value = value ?? "";
    });
  },

  // Bind close button to close event
  bindClose() {
    const btn = document.getElementById("btn-close-modal");
    if (btn) btn.onclick = () => modal.close();
  },
};
