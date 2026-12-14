import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("collegeConnectUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("collegeConnectToken");
  });

  function login(userData, authToken) {
    setUser(userData);
    setToken(authToken);

    localStorage.setItem("collegeConnectUser", JSON.stringify(userData));
    localStorage.setItem("collegeConnectToken", authToken);
  }

  function logout() {
    setUser(null);
    setToken(null);

    localStorage.removeItem("collegeConnectUser");
    localStorage.removeItem("collegeConnectToken");
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}