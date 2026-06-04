import { authService } from "../services/authService.js";
import { validators } from "../utils/validators.js";
// Registration form for new clients

export const registerView = () => {
  const html = `
    <main class="flex items-center justify-center w-full min-h-screen px-4 bg-gradient-to-tr from-slate-50 via-slate-100/60 to-indigo-50/30">
      <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100/50">
        <form id="register-form" class="flex w-full flex-col">
          <div class="mb-8">
            <img src="./src/img/registro.png" alt="Registro Icon" class="w-16 h-16 object-contain" />
          </div>
          <h2 class="text-3xl font-extrabold text-slate-800 tracking-tight">Registrarse</h2>
          <p class="mt-3 text-sm text-slate-500">Crea tu cuenta de cliente para acceder.</p>

          <div id="form-error" class="hidden mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-sm text-rose-700"></div>
          <div id="form-success" class="hidden mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700"></div>

          <div class="mt-8">
            <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="reg-nombre">Nombre Completo</label>
            <input placeholder="Ej. Juan Pérez" class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-slate-800 placeholder-slate-400" required type="text" id="reg-nombre" />
          </div>
          <div class="mt-5">
            <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="reg-username">Usuario</label>
            <input placeholder="Ej. juan123" class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-slate-800 placeholder-slate-400" required type="text" id="reg-username" />
          </div>
          <div class="mt-5">
            <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="reg-password">Contraseña</label>
            <input placeholder="Mínimo 4 caracteres" class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-slate-800 placeholder-slate-400" required type="password" id="reg-password" />
          </div>
          <button type="submit" class="mt-8 py-3 w-full cursor-pointer rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition shadow-md">
            Crear Cuenta
          </button>
          <p class="text-center mt-6 text-sm text-slate-500">
            ¿Ya tienes cuenta? <a href="#/login" class="text-indigo-600 font-semibold hover:underline">Inicia sesión</a>
          </p>
        </form>
      </div>
    </main>
  `;

  setTimeout(() => {
    const form = document.getElementById("register-form");
    const errorBox = document.getElementById("form-error");
    const successBox = document.getElementById("form-success");

    const showError = (msg) => {
      errorBox.textContent = msg;
      errorBox.classList.remove("hidden");
      successBox.classList.add("hidden");
    };

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorBox.classList.add("hidden");

      const userData = {
        nombre: document.getElementById("reg-nombre").value,
        username: document.getElementById("reg-username").value,
        password: document.getElementById("reg-password").value,
      };

      // Validamos con validators antes de hacer la petición
      const errors = validators.registerForm(userData);
      if (errors.length > 0) {
        showError(errors[0]);
        return;
      }

      try {
        const result = await authService.register(userData);
        if (result.success) {
          successBox.textContent =
            "Cuenta creada exitosamente. Redirigiendo...";
          successBox.classList.remove("hidden");
          setTimeout(() => (window.location.hash = "#/login"), 1500);
        }
      } catch (error) {
        showError(error.message);
      }
    });
  }, 0);

  return html;
};
