import { authService } from "../services/authService.js";

// Componente reutilizable de navegación
// Cada vista lo llama con su color y título — sin duplicar HTML

const THEME = {
  admin: {
    bg: "bg-slate-900",
    border: "border-slate-800",
    inner: "bg-slate-800/50",
    innerBorder: "border-slate-700/50",
    text: "text-slate-200",
  },
  tecnico: {
    bg: "bg-indigo-900",
    border: "border-indigo-800",
    inner: "bg-indigo-950/40",
    innerBorder: "border-indigo-700/50",
    text: "text-indigo-200",
  },
  cliente: {
    bg: "bg-emerald-900",
    border: "border-emerald-800",
    inner: "bg-emerald-950/40",
    innerBorder: "border-emerald-700/50",
    text: "text-emerald-200",
  },
};

export const navbar = {
  // Genera el HTML de la navbar según el rol
  render(role, title, userName) {
    const t = THEME[role] || THEME.admin;
    return `
      <nav class="${t.bg} ${t.border} border-b text-white flex justify-between items-center px-6 py-4 shadow-sm">
        <h1 class="text-xl font-bold">${title}</h1>
        <div class="flex items-center space-x-6">
          <div class="flex items-center space-x-3 ${t.inner} px-3.5 py-1.5 rounded-lg border ${t.innerBorder}">
            <span class="text-sm font-medium ${t.text}">
              Bienvenido, <strong class="text-white">${userName}</strong>
            </span>
          </div>
          <button id="btn-logout" class="bg-rose-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-rose-700 transition duration-150 shadow-sm">
            Cerrar Sesión
          </button>
        </div>
      </nav>
    `;
  },

  // Bind logout event — called after inserting HTML to DOM
  bindLogout() {
    const btn = document.getElementById("btn-logout");
    if (btn) btn.onclick = () => authService.logout();
  },
};
