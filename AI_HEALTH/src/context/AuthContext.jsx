import { createContext, useContext, useState } from "react";
import { loginUser } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Restore the signed-in user and token after a page refresh.
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  async function login(email, password) {
    // Credentials are checked by the Express API against MySQL.
    const result = await loginUser(email, password);
    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result.user));
    setUser(result.user);
    return result.user;
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
