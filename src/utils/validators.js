// Funciones de validación reutilizables
// Se usan en los formularios de login, registro y tickets

export const validators = {
  // Valida que un campo no esté vacío
  required(value, fieldName = "Este campo") {
    if (!value || value.trim() === "") {
      return `${fieldName} es obligatorio`;
    }
    return null;
  },

  // Valida longitud mínima
  minLength(value, min, fieldName = "Este campo") {
    if (value && value.trim().length < min) {
      return `${fieldName} debe tener al menos ${min} caracteres`;
    }
    return null;
  },

  // Valida que el username no tenga espacios
  noSpaces(value, fieldName = "El usuario") {
    if (value && /\s/.test(value)) {
      return `${fieldName} no puede contener espacios`;
    }
    return null;
  },

  // Valida el formulario de login
  loginForm({ username, password }) {
    const errors = [];
    const reqUser = validators.required(username, "El usuario");
    const reqPass = validators.required(password, "La contraseña");
    if (reqUser) errors.push(reqUser);
    if (reqPass) errors.push(reqPass);
    return errors;
  },

  // Valida el formulario de registro
  registerForm({ nombre, username, password }) {
    const errors = [];
    const reqNombre = validators.required(nombre, "El nombre");
    const reqUser = validators.required(username, "El usuario");
    const reqPass = validators.required(password, "La contraseña");
    const minPass = validators.minLength(password, 4, "La contraseña");
    const spaces = validators.noSpaces(username);
    if (reqNombre) errors.push(reqNombre);
    if (reqUser) errors.push(reqUser);
    if (reqPass) errors.push(reqPass);
    if (minPass) errors.push(minPass);
    if (spaces) errors.push(spaces);
    return errors;
  },

  // Validate ticket form
  ticketForm({ nombre, descripcion }) {
    const errors = [];
    const reqNombre = validators.required(nombre, "Ticket name");
    const reqDesc = validators.required(descripcion, "Description");
    if (reqNombre) errors.push(reqNombre);
    if (reqDesc) errors.push(reqDesc);
    return errors;
  },
};
