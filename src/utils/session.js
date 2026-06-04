export const session = {
  saveUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
  },
  // Recover user from storage and convert string to object
  getUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
  // Clear user session from localStorage
  clearUser: () => {
    localStorage.removeItem("user");
  },
};
