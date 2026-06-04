import { session } from "../utils/session.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

// Vista que se muestra cuando un usuario intenta acceder a una ruta sin permiso
// Requisito explícito del documento: mostrar mensaje de acceso denegado, no solo redirigir

export const deniedView = () => {
  const user = session.getUser();

  const html = `
    <main class="flex items-center justify-center w-full min-h-screen px-4 bg-gradient-to-tr from-slate-50 via-slate-100/60 to-rose-50/30">
      <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-xl text-center">
        
        <div class="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
          </svg>
        </div>

        <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">Acceso Denegado</h2>
        
        <p class="mt-3 text-sm text-slate-500">
          No tienes permisos para ver esta sección.<br>
          Tu rol actual es <strong class="text-slate-700">${user?.role ?? "desconocido"}</strong>.
        </p>

        <button 
          id="btn-go-back"
          class="mt-8 py-3 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-150 shadow-md"
        >
          Ir a mi panel
        </button>
      </div>
    </main>
  `;

  setTimeout(() => {
    document.getElementById("btn-go-back")?.addEventListener("click", () => {
      if (user) roleMiddleware.redirectByRole(user);
      else window.location.hash = "#/login";
    });
  }, 0);

  return html;
};
