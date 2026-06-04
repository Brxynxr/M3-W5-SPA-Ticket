import { authService } from "../services/authService.js";
import { validators } from "../utils/validators.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
// Login SPA with role-based redirection

export const loginView = () => {
  const html = `
    <main class="flex items-center justify-center w-full min-h-screen px-4 bg-gradient-to-tr from-slate-50 via-slate-100/60 to-indigo-50/30">
      <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100/50">
        <form id="login-form" class="flex w-full flex-col">
          <div class="mb-8">
            <img src="./src/img/login.png" alt="Login Icon" class="w-16 h-16 object-contain" />
          </div>
          <h2 class="text-3xl font-extrabold text-slate-800 tracking-tight">Iniciar Sesión</h2>
          <p class="mt-3 text-sm text-slate-500">Ingresa tu usuario y contraseña para acceder al sistema.</p>

          <div id="form-error" class="hidden mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-sm text-rose-700"></div>

          <div class="mt-8">
            <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="username">Usuario</label>
            <input placeholder="Ingresa tu usuario" class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-slate-800 placeholder-slate-400" required type="text" id="username" />
          </div>
          <div class="mt-5">
            <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="password">Contraseña</label>
            <input placeholder="Ingresa tu contraseña" class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-slate-800 placeholder-slate-400" required type="password" id="password" />
          </div>
          <button type="submit" class="mt-8 py-3 w-full cursor-pointer rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition shadow-md">
            Entrar
          </button>
          <p class="text-center mt-6 text-sm text-slate-500">
            ¿No tienes una cuenta aún? <a href="#/register" class="text-indigo-600 font-semibold hover:underline">Regístrate</a>
          </p>
        </form>
      </div>
    </main>
  `;

  setTimeout(() => {
    const form = document.getElementById("login-form");
    const errorBox = document.getElementById("form-error");

    const showError = (msg) => {
      errorBox.textContent = msg;
      errorBox.classList.remove("hidden");
    };

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorBox.classList.add("hidden");

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      // Validamos con validators antes de hacer la petición
      const errors = validators.loginForm({ username, password });
      if (errors.length > 0) {
        showError(errors[0]);
        return;
      }

      try {
        const result = await authService.login(username, password);
        if (result.success) {
          roleMiddleware.redirectByRole(result.user);
        } else {
          showError(result.message);
        }
      } catch (error) {
        showError(error.message);
      }
    });
  }, 0);

  return html;
};
